// The present on /unwrap, as a place: a clearing in the snow, at night, with the
// northern lights over it. The page owns the puzzle and its rules. This only
// draws what it is told, and answers with promises that settle when a move ends.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { OBB } from 'three/examples/jsm/math/OBB.js';
import { BEAT, LAST_BEAT, LETTER_BEATS, type createSound } from './sound';

export interface BlockSpec {
  word: string;
  group: number;
  /** Place in the message, 0 to 15. */
  order: number;
}
export interface SceneOptions {
  canvas: HTMLCanvasElement;
  blocks: BlockSpec[];
  groupNames: string[];
  /** The message, word by word: YOUR, GIFT, NYT, GAMES. */
  message: string[];
  /** The greeting in the sky, one entry a line on a phone. */
  greeting: string[];
  /** What the sky says at the end. */
  farewell: string;
  sound: ReturnType<typeof createSound>;
}
export interface Rect { x: number; y: number; w: number; h: number }

const INK = '#0B2A21';
const SNOW = '#F4F7F2';
const BERRY = '#C8283F';
const GOLD = '#F6C445';
const PAINT = ['#F28B3A', '#86C6F0', '#F497AE', '#8AD8A4'];
const BULB = ['#FF9A3D', '#7CCBFF', '#FF86A8', '#7DFFAE'];

const PITCH = 1.05;
const DEPTH = 0.74;
const WALL_Z = 2.3;
const GIFT_Z = -1.2;
const FOV = 32;
const TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2));

const { lerp, clamp, smoothstep } = THREE.MathUtils;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

const ease = {
  linear: (t: number) => t,
  in: (t: number) => t * t * t,
  out: (t: number) => 1 - (1 - t) ** 3,
  inOut: (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  back: (t: number) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
};

const NOISE = /* glsl */ `
  float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
  }`;

export async function createScene(o: SceneOptions) {
  const { canvas, sound } = o;
  await Promise.all([document.fonts.load('800 40px Archivo'), document.fonts.load('900 40px Archivo')]);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const haze = new THREE.Color().setRGB(0.020, 0.074, 0.098);
  scene.fog = new THREE.FogExp2(haze, 0.017);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.2;

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 400);
  // Where the camera stands when nobody is moving it. The buttons are placed by this one.
  const still = new THREE.PerspectiveCamera(FOV, 1, 0.5, 400);

  const time = { value: 0 };
  const px = { value: 1 }; // pixels across one unit, one unit away

  // ------------------------------------------------------------ moving things

  type Step = (now: number) => boolean;
  const running = new Set<Step>();
  let clock = 0; // ms, stops while the tab is hidden, so nothing finishes unseen

  function tween(ms: number, step: (t: number) => void, curve = ease.inOut, delay = 0) {
    return new Promise<void>((done) => {
      const from = clock + delay;
      running.add((now) => {
        if (now < from) return true;
        const t = clamp((now - from) / ms, 0, 1);
        step(curve(t));
        if (t < 1) return true;
        done();
        return false;
      });
    });
  }
  const after = (ms: number) => tween(1, () => {}, ease.linear, ms);

  // ------------------------------------------------------------ canvases to paint on

  function paint(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
    const el = document.createElement('canvas');
    el.width = w;
    el.height = h;
    const c = el.getContext('2d')!;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    draw(c);
    const texture = new THREE.CanvasTexture(el);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return {
      texture,
      redraw(next: (c: CanvasRenderingContext2D) => void) {
        c.clearRect(0, 0, w, h);
        next(c);
        texture.needsUpdate = true;
      },
    };
  }

  const glow = paint(64, 64, (c) => {
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(255,255,255,.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
  }).texture;

  // ------------------------------------------------------------ sky

  const aurora = { value: 0.42 };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(200, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { uT: time, uA: aurora, uHaze: { value: haze } },
      vertexShader: `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: /* glsl */ `
        varying vec3 vDir; uniform float uT, uA; uniform vec3 uHaze;
        ${NOISE}
        void main(){
          vec3 d = normalize(vDir);
          float w = max(.12, -d.z);
          float u = d.x / w, v = d.y / w;
          vec3 col = mix(uHaze, vec3(.009, .036, .062), smoothstep(0., .16, v));
          col = mix(col, vec3(.004, .010, .028), smoothstep(.1, .42, v));

          vec2 g = vec2(u, v) * 95.;
          vec2 id = floor(g);
          float s = hash(id);
          vec2 off = vec2(hash(id + 3.1), hash(id + 7.7)) * .7 + .15;
          float tw = .65 + .35 * sin(uT * (1. + 3. * hash(id + 9.)) + s * 40.);
          col += vec3(.8, .9, 1.) * step(.93, s) * smoothstep(.11, .0, length(fract(g) - off)) * tw * smoothstep(.02, .14, v) * (.3 + 1.1 * hash(id + 5.));

          vec3 a = vec3(0.);
          for (int i = 0; i < 4; i++) {
            float f = float(i);
            float x = u * (1.5 + f * .45) + f * 7.31;
            float base = .06 + f * .034 + .085 * noise(vec2(x * 1.6 + uT * .035, f * 3. + uT * .02)) + .012 * sin(x * 5. + uT * .16);
            float h = v - base;
            float ray = .6 * noise(vec2(x * 15. + uT * .22, f * 9.)) + .4 * noise(vec2(x * 46. - uT * .3, f * 4.));
            float len = .035 + .17 * ray * ray + .03;
            float up = smoothstep(-.014, .01, h) * exp(-max(h, 0.) / len);
            float band = smoothstep(.22, .72, noise(vec2(x * .95 - uT * .045, f * 5. + 2.)));
            vec3 tint = mix(vec3(.16, 1., .52), vec3(.10, .62, .78), smoothstep(.02, .11, h));
            tint = mix(tint, vec3(.52, .20, .85), smoothstep(.08, .24, h));
            a += tint * up * band * (.3 + ray) * (1. - f * .16);
          }
          col += a * uA * .8;
          col += (hash(gl_FragCoord.xy + fract(uT)) - .5) / 200.;
          gl_FragColor = vec4(max(col, 0.), 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  );
  sky.renderOrder = -10;
  scene.add(sky);

  // ------------------------------------------------------------ light

  // Moonlight from behind, almost nothing from the sky, and one warm lamp on the clearing.
  const hemi = new THREE.HemisphereLight('#5AA0D8', '#123A4A', 0.6);
  const key = new THREE.SpotLight('#FFE6C4', 1500, 60, 0.4, 1, 2);
  key.position.set(5.5, 11.5, 14);
  key.target.position.set(0, 1.7, 0.6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 6;
  key.shadow.camera.far = 40;
  key.shadow.bias = -0.0003;
  key.shadow.normalBias = 0.03;
  key.shadow.radius = 5;
  scene.add(key.target);
  const moon = new THREE.DirectionalLight('#86B8FF', 1.25);
  moon.position.set(-8, 7, -9);
  const ember = new THREE.PointLight('#FFC463', 0, 16, 1.6); // what is inside the box
  ember.position.set(0, 2.6, GIFT_Z);
  scene.add(hemi, key, moon, ember);

  // ------------------------------------------------------------ ground

  const heightAt = (x: number, z: number) => {
    const far = smoothstep(Math.hypot(x * 0.8, z - 0.5), 4.5, 17);
    return (
      far * (0.75 * Math.sin(x * 0.21 + 1.3) * Math.cos(z * 0.17) + 0.4 * Math.sin(x * 0.47 + z * 0.31) + 0.35) +
      0.035 * Math.sin(x * 1.7 + z) * Math.sin(z * 1.3)
    );
  };
  {
    const g = new THREE.PlaneGeometry(190, 150, 190, 150).rotateX(-Math.PI / 2).translate(0, 0, -48);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, heightAt(p.getX(i), p.getZ(i)));
    g.computeVertexNormals();
    const ground = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#D5E6F2', roughness: 0.92, envMapIntensity: 0.4 }));
    ground.receiveShadow = true;
    scene.add(ground);
  }

  // ------------------------------------------------------------ trees

  // One spruce, a unit tall: tiers of drooping boughs with snow lying on them.
  function spruce(seed: number) {
    const tiers = 13;
    const around = 60;
    const parts: THREE.BufferGeometry[] = [];
    const green = new THREE.Color('#1C6B52');
    const deep = new THREE.Color('#071F1D');
    const white = new THREE.Color('#D3E9FF');
    const wobble = (n: number) => Math.abs((Math.sin(n * 127.1 + seed * 31.7) * 43758.5) % 1);
    for (let i = 0; i < tiers; i++) {
      const f = i / tiers;
      const rim = 0.09 + 0.83 * f ** 0.94;
      const top = Math.min(1, rim + 0.2 - 0.07 * f);
      const radius = 0.265 * (1 - f) ** 0.92 + 0.012;
      const rings = 6;
      const pos: number[] = [];
      const col: number[] = [];
      const index: number[] = [];
      // Boughs: each one its own length, coming to a point and sagging at the end.
      const boughs = Math.max(6, 15 - i);
      const turn = i * 2.4 + seed;
      for (let r = 0; r <= rings; r++) {
        const s = r / rings;
        for (let k = 0; k <= around; k++) {
          const a = ((k % around) / around) * Math.PI * 2;
          const at = ((a + turn) / (Math.PI * 2)) * boughs;
          const which = Math.floor(at) % boughs;
          const across = Math.abs((at % 1) - 0.5) * 2; // 0 on the bough, 1 between two
          const long = 0.78 + 0.34 * wobble(which + i * 17);
          const reach = 1 - 0.36 * across ** 1.3 * s;
          const rad = radius * (0.03 + 0.97 * s ** 0.9) * lerp(1, long, s) * reach;
          const y = lerp(top, rim, s ** 1.05) + 0.02 * across * s * s - 0.014 * s ** 3 * long;
          pos.push(Math.cos(a) * rad, y, Math.sin(a) * rad);
          const lying = smoothstep(s - across * 0.85 + wobble(which * 3 + i) * 0.35, 0.34, 0.66) * smoothstep(1.02 - s, 0, 0.14);
          const c = deep.clone().lerp(green, clamp(s * 1.1 - across * 0.35, 0, 1)).lerp(white, lying * 0.95);
          col.push(c.r, c.g, c.b);
          if (r && k) {
            const n = r * (around + 1) + k;
            index.push(n, n - 1, n - around - 1, n - 1, n - around - 2, n - around - 1);
          }
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      g.setIndex(index);
      g.computeVertexNormals();
      parts.push(g);
    }
    const trunk = new THREE.CylinderGeometry(0.022, 0.03, 0.2, 8).translate(0, 0.08, 0);
    trunk.deleteAttribute('uv');
    const brown = new THREE.Color('#3A2A22');
    trunk.setAttribute(
      'color',
      new THREE.Float32BufferAttribute(Array.from({ length: trunk.attributes.position.count }, () => brown.toArray()).flat(), 3),
    );
    return mergeGeometries([...parts, trunk]);
  }
  const bark = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide, envMapIntensity: 0.4 });

  {
    // The forest behind. Thin in the middle, so the sky has room over the clearing.
    const spots: [number, number, number][] = [];
    let tries = 0;
    while (spots.length < 150 && tries++ < 4000) {
      const z = rand(-62, -11);
      const x = rand(-1, 1) * (13 - z * 0.75);
      const open = Math.abs(x) / (4 - z * 0.13);
      if (z > -26 && open < 1) continue;
      if (spots.some(([a, b]) => Math.hypot(a - x, b - z) < 2)) continue;
      spots.push([x, z, rand(3.2, 6) * (1 + clamp(open - 1, 0, 1) * 0.35)]);
    }
    const m = new THREE.Matrix4();
    const turn = new THREE.Quaternion();
    for (let v = 0; v < 3; v++) {
      const mine = spots.filter((_, i) => i % 3 === v);
      const forest = new THREE.InstancedMesh(spruce(v * 2.1 + 4), bark, mine.length);
      mine.forEach(([x, z, h], i) => {
        turn.setFromEuler(new THREE.Euler(rand(-0.03, 0.03), rand(0, 6), rand(-0.03, 0.03)));
        const fat = h * rand(0.85, 1.15);
        forest.setMatrixAt(i, m.compose(new THREE.Vector3(x, heightAt(x, z) - 0.2, z), turn, new THREE.Vector3(fat, h, fat)));
      });
      scene.add(forest);
    }
  }

  // Four trees with lights on them, one for each group of words.
  const HERO = [
    { x: -3.7, z: -5.2, h: 6.0 },
    { x: 3.9, z: -6.2, h: 6.7 },
    { x: -1.9, z: -11, h: 6.9 },
    { x: 2.0, z: -12.4, h: 7.6 },
  ];
  const starShape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const r = i % 2 ? 0.15 : 0.36;
    starShape[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  const starGeometry = new THREE.ExtrudeGeometry(starShape, { depth: 0.06, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 2 }).center();

  const heroes = HERO.map((spec, i) => {
    const group = new THREE.Group();
    const mesh = new THREE.Mesh(spruce(i * 1.7), bark);
    mesh.scale.set(spec.h * 1.05, spec.h, spec.h * 1.05);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);

    const count = 120;
    const pos: number[] = [];
    const at: number[] = [];
    for (let b = 0; b < count; b++) {
      const t = b / (count - 1);
      const up = 1 - Math.sqrt(1 - t * 0.985); // as many to a metre at the foot as at the tip
      const y = 0.12 + 0.8 * up;
      const a = up * Math.PI * 2 * 8.2 + i;
      const r = 0.262 * (1 - (y - 0.09) / 0.91) ** 0.92 + 0.012;
      pos.push(Math.cos(a) * r * spec.h * 1.05, (y + 0.012 * Math.sin(b * 1.9)) * spec.h, Math.sin(a) * r * spec.h * 1.05);
      at.push(up);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aAt', new THREE.Float32BufferAttribute(at, 1));
    const lit = { value: 0 };
    const bulbs = new THREE.Points(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uT: time, uLit: lit, uPx: px, uColor: { value: new THREE.Color(BULB[i]) } },
        vertexShader: /* glsl */ `
          attribute float aAt; uniform float uT, uLit, uPx; varying float vOn;
          void main(){
            float on = step(.001, uLit) * smoothstep(aAt - .04, aAt + .02, uLit * 1.06);
            vOn = on * (.72 + .28 * sin(uT * 2.6 + aAt * 210.));
            vec4 p = modelViewMatrix * vec4(position, 1.);
            p.z += .25;
            gl_PointSize = uPx * (.3 + .3 * on * (1. - smoothstep(.0, .2, uLit * 1.06 - aAt))) / -p.z;
            gl_Position = projectionMatrix * p;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor; varying float vOn;
          void main(){
            float d = length(gl_PointCoord - .5) * 2.;
            float core = smoothstep(.3, .16, d);
            float halo = pow(max(0., 1. - d), 2.2);
            gl_FragColor = vec4((uColor * halo * .75 + mix(uColor, vec3(1.), .75) * core) * vOn, 1.);
            #include <colorspace_fragment>
          }`,
      }),
    );
    group.add(bulbs);

    const wash = new THREE.PointLight(BULB[i], 0, 14, 1.5);
    wash.position.set(0, spec.h * 0.4, spec.h * 0.42);
    const star = new THREE.Mesh(starGeometry, new THREE.MeshStandardMaterial({ color: GOLD, emissive: '#FFC63A', emissiveIntensity: 0, roughness: 0.4, toneMapped: false, fog: false }));
    star.position.y = spec.h * 1.045;
    star.scale.setScalar(0);
    const shine = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: '#FFC65A', blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, fog: false }));
    shine.position.copy(star.position);
    shine.scale.setScalar(3.4);
    group.add(wash, star, shine);
    scene.add(group);
    return { spec, group, lit, wash, star, shine };
  });

  function lightTree(i: number) {
    const h = heroes[i];
    tween(1700, (t) => {
      h.lit.value = t;
      h.wash.intensity = 26 * t;
    }, ease.inOut);
    tween(700, (t) => {
      h.star.scale.setScalar(t);
      h.star.rotation.y = (1 - t) * 6;
      (h.star.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.85 * t;
      h.shine.material.opacity = 0.75 * t;
    }, ease.back, 1450);
  }

  // ------------------------------------------------------------ snow in the air

  {
    const count = 1100;
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      pos.set([rand(-17, 17), rand(0, 17), rand(-24, 13)], i * 3);
      seed.set([Math.random(), Math.random()], i * 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 2));
    const flakes = new THREE.Points(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uT: time, uPx: px },
        vertexShader: /* glsl */ `
          attribute vec2 aSeed; uniform float uT, uPx; varying float vA;
          void main(){
            vec3 p = position;
            p.y = mod(p.y - uT * (.55 + aSeed.x * .6), 17.) - .3;
            p.x += sin(uT * (.3 + aSeed.y * .5) + aSeed.x * 40.) * .7;
            p.z += cos(uT * .4 + aSeed.y * 40.) * .4;
            vec4 v = modelViewMatrix * vec4(p, 1.);
            float s = uPx * (.045 + .05 * aSeed.y) / max(.8, -v.z);
            gl_PointSize = min(s, 60.);
            vA = mix(.85, .16, smoothstep(6., 40., s)) * smoothstep(1., 4., -v.z);
            gl_Position = projectionMatrix * v;
          }`,
        fragmentShader: `varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(.9, .97, 1., vA * smoothstep(1., .15, d)); }`,
      }),
    );
    flakes.frustumCulled = false;
    flakes.renderOrder = 5;
    scene.add(flakes);
  }

  // Glints lying on the snow.
  {
    const pos: number[] = [];
    for (let i = 0; i < 420; i++) {
      const x = rand(-12, 12);
      const z = rand(-12, 9);
      pos.push(x, heightAt(x, z) + 0.02, z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    scene.add(
      new THREE.Points(
        g,
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: { uT: time, uPx: px },
          vertexShader: `uniform float uT, uPx; varying float vA; void main(){ float s = fract(sin(dot(position.xz, vec2(12.98, 78.23))) * 43758.5); vA = pow(max(0., sin(uT * (.5 + s) + s * 90.)), 14.); vec4 v = modelViewMatrix * vec4(position, 1.); gl_PointSize = uPx * .06 / -v.z; gl_Position = projectionMatrix * v; }`,
          fragmentShader: `varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.9, .97, 1.) * vA * smoothstep(1., .1, d), 1.); }`,
        }),
      ),
    );
  }

  // Powder, thrown up wherever something lands.
  const PUFFS = 260;
  const puff = {
    next: 0,
    pos: new Float32Array(PUFFS * 3).fill(-50),
    life: new Float32Array(PUFFS),
    vel: Array.from({ length: PUFFS }, () => new THREE.Vector3()),
    geometry: new THREE.BufferGeometry(),
  };
  puff.geometry.setAttribute('position', new THREE.BufferAttribute(puff.pos, 3));
  puff.geometry.setAttribute('aLife', new THREE.BufferAttribute(puff.life, 1));
  {
    const points = new THREE.Points(
      puff.geometry,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uPx: px },
        vertexShader: `attribute float aLife; uniform float uPx; varying float vL; void main(){ vL = aLife; vec4 v = modelViewMatrix * vec4(position, 1.); gl_PointSize = uPx * (.1 + .34 * (1. - aLife)) / -v.z; gl_Position = projectionMatrix * v; }`,
        fragmentShader: `varying float vL; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(.88, .95, .97, .5 * vL * smoothstep(1., .0, d)); }`,
      }),
    );
    points.frustumCulled = false;
    points.renderOrder = 4;
    scene.add(points);
  }
  function powder(x: number, z: number, n: number, force = 1) {
    for (let i = 0; i < n; i++) {
      const k = puff.next++ % PUFFS;
      const a = rand(0, Math.PI * 2);
      puff.pos.set([x + Math.cos(a) * 0.4, 0.06, z + Math.sin(a) * 0.35], k * 3);
      puff.vel[k].set(Math.cos(a) * rand(0.5, 1.6), rand(0.5, 1.9), Math.sin(a) * rand(0.4, 1.3)).multiplyScalar(force);
      puff.life[k] = 1;
    }
  }

  // ------------------------------------------------------------ the present

  const satin = new THREE.MeshPhysicalMaterial({ color: '#F7B52C', metalness: 0.12, roughness: 0.3, clearcoat: 0.5, clearcoatRoughness: 0.25, emissive: '#8A4B00', emissiveIntensity: 0.32, side: THREE.DoubleSide, envMapIntensity: 2.4 });
  const wrap = paint(1024, 1024, (c) => {
    c.fillStyle = BERRY;
    c.fillRect(0, 0, 1024, 1024);
    c.font = '900 118px Archivo';
    const letters = 'WORDPLAYCLUEGRIDBEEVOWELTILE';
    let n = 0;
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 6; col++) {
        c.save();
        c.translate(((col + (row % 2 ? 0.75 : 0.25)) / 6) * 1024, ((row + 0.5) / 6) * 1024);
        c.rotate(((n * 37) % 11) / 11 - 0.45);
        c.fillStyle = n % 3 ? '#E4566A' : '#F3B9A6';
        c.fillText(letters[n % letters.length], 0, 0);
        c.restore();
        n++;
      }
    }
  }).texture;
  const paper = new THREE.MeshPhysicalMaterial({ map: wrap, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 1.3 });

  const gift = new THREE.Group();
  gift.position.set(0, 0, GIFT_Z);
  gift.rotation.y = -0.52;
  scene.add(gift);
  const solid = <T extends THREE.Mesh>(m: T) => {
    m.castShadow = m.receiveShadow = true;
    return m;
  };
  const box = (w: number, h: number, d: number, r: number, m: THREE.Material) => solid(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m));

  const body = new THREE.Group();
  body.add(box(3, 2.2, 3, 0.05, paper));
  body.children[0].position.y = 1.1;
  const lining = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#FFD27A' }));
  lining.position.y = 2.206;
  body.add(lining);
  const sashes = [box(0.56, 2.22, 3.05, 0.03, satin), box(3.05, 2.22, 0.56, 0.03, satin)];
  sashes.forEach((s) => {
    s.geometry.translate(0, 1.1, 0);
    body.add(s);
  });

  const lid = new THREE.Group();
  lid.position.y = 1.98;
  const lidBox = box(3.26, 0.62, 3.26, 0.06, paper);
  lidBox.position.y = 0.31;
  const lidSashes = [box(0.56, 0.65, 3.31, 0.03, satin), box(3.31, 0.65, 0.56, 0.03, satin)];
  lidSashes.forEach((s) => (s.position.y = 0.315));
  lid.add(lidBox, ...lidSashes);
  gift.add(body, lid);

  // A strip of ribbon along a curve.
  function strip(points: THREE.Vector3[], side: THREE.Vector3, width: (t: number) => number, notch = false) {
    const curve = new THREE.CatmullRomCurve3(points);
    const n = 48;
    const pos: number[] = [];
    const index: number[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const p = curve.getPoint(t);
      const w = width(t) / 2;
      const mid = notch && i === n ? curve.getPoint(0.88) : p;
      pos.push(p.x - side.x * w, p.y - side.y * w, p.z - side.z * w, mid.x, mid.y + 0.012, mid.z, p.x + side.x * w, p.y + side.y * w, p.z + side.z * w);
      if (i) {
        const a = i * 3;
        for (const k of [0, 1]) index.push(a + k, a + k - 3, a + k + 1, a + k + 1, a + k - 3, a + k - 2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    const ribbon = new THREE.Mesh(g, satin);
    ribbon.castShadow = true; // but takes none: a single sheet shadows itself in stripes
    return ribbon;
  }

  const bow = new THREE.Group();
  bow.position.y = 0.64;
  lid.add(bow);
  const loops: THREE.Group[] = [];
  for (const [turn, length, height, rise, width] of [
    [0.2, 1.42, 1.0, 0.5, 0.62],
    [0.2 + Math.PI, 1.42, 1.0, 0.5, 0.62],
    [1.35, 1.05, 0.85, 0.72, 0.54],
    [1.35 + Math.PI, 1.05, 0.85, 0.72, 0.54],
    [0.8, 0.72, 0.62, 0.95, 0.46],
    [0.8 + Math.PI, 0.72, 0.62, 0.95, 0.46],
  ]) {
    const pts = Array.from({ length: 15 }, (_, i) => {
      const a = i / 14;
      return new THREE.Vector3(length * Math.sin(Math.PI * a) ** 0.85, -height * 0.5 * Math.sin(2 * Math.PI * a) + rise * Math.sin(Math.PI * a), 0);
    });
    const loop = new THREE.Group();
    loop.add(strip(pts, new THREE.Vector3(0, 0, 1), (t) => width * (0.28 + 0.72 * Math.sin(Math.PI * t) ** 0.7)));
    loop.rotation.y = turn;
    loop.position.y = 0.12;
    loops.push(loop);
    bow.add(loop);
  }
  const knot = solid(new THREE.Mesh(new THREE.SphereGeometry(0.27, 24, 18), satin));
  knot.scale.set(1.1, 0.8, 1.1);
  knot.position.y = 0.16;
  bow.add(knot);
  const tails = [-1, 1].map((s) => {
    const v = (x: number, y: number, z: number) => new THREE.Vector3(x * s, y, z);
    const tail = strip(
      [v(0, 0.1, 0), v(0.28, 0.2, 0.55), v(0.5, 0.05, 1.1), v(0.62, 0.03, 1.55), v(0.7, -0.25, 1.78), v(0.78, -0.8, 1.8), v(0.72, -1.35 - (s > 0 ? 0.35 : 0), 1.86)],
      new THREE.Vector3(1, 0, 0),
      (t) => 0.2 + 0.26 * smoothstep(t, 0, 0.35),
      true,
    );
    bow.add(tail);
    return tail;
  });

  // Light, standing in the open box.
  const shaftOn = { value: 0 };
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(3.3, 1.3, 8, 40, 1, true).translate(0, 4, 0),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uOn: shaftOn, uT: time },
      vertexShader: `varying vec2 vUv; varying float vF; void main(){ vUv = uv; vec3 n = normalize(normalMatrix * normal); vec4 p = modelViewMatrix * vec4(position, 1.); vF = abs(dot(n, normalize(-p.xyz))); gl_Position = projectionMatrix * p; }`,
      fragmentShader: `varying vec2 vUv; varying float vF; uniform float uOn, uT; void main(){ float ray = .7 + .3 * sin(vUv.x * 43.982 + uT * 1.5) * sin(vUv.x * 25.133 - uT); gl_FragColor = vec4(vec3(1., .62, .22) * uOn * pow(1. - vUv.y, 1.7) * pow(vF, 1.6) * ray * .8, 1.); }`,
    }),
  );
  shaft.position.set(0, 2.1, GIFT_Z);
  shaft.visible = false;
  scene.add(shaft);

  /** How far the ribbon has been pulled, 0 to 1. */
  function pull(p: number) {
    loops.forEach((l, i) => {
      l.scale.set(1 - 0.72 * p, 1 - 0.55 * p, 1 - 0.25 * p);
      l.rotation.z = Math.sin(p * 9 + i) * 0.05 * p;
    });
    tails[1].scale.set(1 + 0.12 * p, 1 + 0.75 * p, 1 + 0.12 * p);
    tails[0].scale.set(1, 1 - 0.3 * p, 1 - 0.1 * p);
    bow.rotation.y = 0.14 * p;
    bow.position.y = 0.64 - 0.05 * p;
    gift.rotation.x = 0.018 * p;
  }

  // ------------------------------------------------------------ the blocks

  const blockGeometry = new RoundedBoxGeometry(1, 1, DEPTH, 5, 0.075);
  const wordSize = 87;

  function drawWord(c: CanvasRenderingContext2D, word: string, solved: boolean) {
    c.fillStyle = '#fff';
    c.fillRect(0, 0, 512, 512);
    // A routed groove, as on a toy block.
    c.strokeStyle = 'rgba(11,42,33,.16)';
    c.lineWidth = 7;
    c.beginPath();
    c.roundRect(37, 37, 438, 438, 34);
    c.stroke();
    c.fillStyle = INK;
    c.font = `800 ${wordSize}px Archivo`;
    const lines = word.toUpperCase().split(' ');
    const mid = solved ? 192 : 262;
    lines.forEach((l, i) => c.fillText(l, 256, mid + (i - (lines.length - 1) / 2) * wordSize * 1.04));
  }
  function drawLetter(c: CanvasRenderingContext2D, letter: string, order: number) {
    const gold = order >= 8;
    // Upside down here, because the block turns over forwards to show it.
    c.translate(512, 512);
    c.rotate(Math.PI);
    c.fillStyle = gold ? GOLD : BERRY;
    c.fillRect(0, 0, 512, 512);
    c.strokeStyle = gold ? 'rgba(11,42,33,.3)' : 'rgba(255,255,255,.4)';
    c.lineWidth = 9;
    c.beginPath();
    c.roundRect(37, 37, 438, 438, 34);
    c.stroke();
    c.fillStyle = gold ? INK : '#FFFFFF';
    c.font = '900 390px Archivo';
    c.fillText(letter, 256, 278);
  }

  const cream = new THREE.Color(SNOW);
  const picked = new THREE.Color(GOLD);
  const blocks = o.blocks.map((spec) => {
    const face = paint(512, 512, (c) => drawWord(c, spec.word, false));
    const back = paint(512, 512, (c) => drawLetter(c, spec.word[0].toUpperCase(), spec.order));
    const look = { roughness: 0.62, clearcoat: 0.12, clearcoatRoughness: 0.5, envMapIntensity: 0.6, specularIntensity: 0.2 };
    const front = new THREE.MeshPhysicalMaterial({ ...look, map: face.texture, color: SNOW });
    const sides = new THREE.MeshPhysicalMaterial({ ...look, color: SNOW });
    const rear = new THREE.MeshPhysicalMaterial({ ...look, map: back.texture });
    const mesh = solid(new THREE.Mesh(blockGeometry, [sides, sides, sides, sides, front, rear]));
    mesh.visible = false;
    scene.add(mesh);
    return {
      spec, mesh, face, front, sides,
      at: new THREE.Vector3(),
      tone: cream.clone(),
      toneTo: cream.clone(),
      push: 0, pushTo: 0, pushSpeed: 0, lift: 0,
      picked: false, hover: false, solved: false, move: 0,
    };
  });
  type Block = (typeof blocks)[number];

  const wallSpot = (row: number, col: number) => new THREE.Vector3((col - 1.5) * PITCH, (3 - row) * PITCH + 0.5, WALL_Z);

  // Every move has three parts: straight out of the wall, across, and straight back
  // in. Nothing goes sideways until it is clear of its neighbours.
  const lifted = (t: number) => smoothstep(t, 0, 0.3) * (1 - smoothstep(t, 0.7, 1));
  const crossed = (t: number) => THREE.MathUtils.smootherstep(t, 0.24, 0.76);

  interface Carry { b: Block; to: THREE.Vector3; ms: number; delay: number; out: number; tumble: number }

  function carry({ b, to, ms, delay, out, tumble }: Carry) {
    const turn = ++b.move;
    const from = b.at.clone();
    return tween(ms, (t) => {
      if (b.move !== turn) return;
      const go = crossed(t);
      b.at.lerpVectors(from, to, go);
      b.at.z += lifted(t) * out;
      b.mesh.rotation.z = Math.sin(Math.PI * go) * tumble;
    }, ease.linear, delay);
  }

  /**
   * Gives each move a distance out from the wall at which it meets nothing. Works
   * through them in turn, trying the nearest layer first and stepping further out
   * whenever the path would touch one already planned.
   */
  function route(moves: { b: Block; to: THREE.Vector3 }[], ms: number, stagger: number): Carry[] {
    const planned: Carry[] = [];
    const total = ms + stagger * moves.length;
    const at = (c: Carry, time: number) => {
      const t = clamp((time - c.delay) / ms, 0, 1);
      const go = crossed(t);
      const a = Math.abs(Math.sin(Math.PI * go) * c.tumble);
      return {
        x: lerp(c.b.at.x, c.to.x, go),
        y: lerp(c.b.at.y, c.to.y, go),
        z: lifted(t) * c.out + c.b.push,
        half: (Math.cos(a) + Math.sin(a)) / 2,
      };
    };
    const touches = (a: Carry, b: Carry) => {
      for (let time = 0; time <= total; time += 14) {
        const p = at(a, time);
        const q = at(b, time);
        const room = p.half + q.half + 0.01;
        if (Math.abs(p.z - q.z) < DEPTH + 0.05 && Math.abs(p.x - q.x) < room && Math.abs(p.y - q.y) < room) return true;
      }
      return false;
    };
    moves.forEach(({ b, to }, i) => {
      const c: Carry = { b, to, ms, delay: i * stagger, out: 0, tumble: rand(-0.12, 0.12) };
      for (let layer = 0; layer < moves.length; layer++) {
        c.out = 1 + layer * (DEPTH + 0.08);
        if (!planned.some((other) => touches(c, other))) break;
      }
      planned.push(c);
    });
    return planned;
  }

  // Out of the box: up, over the top of whatever is already in the wall, and in from
  // the front, square to it by then.
  const FLIGHT = 1250;
  const GAP = 115;
  const MOUTH = new THREE.Vector3(0, 1.9, GIFT_Z);
  interface Flight { to: THREE.Vector3; rise: number; fling: number; out: number; spin: THREE.Vector3 }
  const grown = (t: number) => lerp(0.3, 1, Math.min(1, t * 1.9));
  const unspun = (t: number) => 1 - Math.min(1, t / 0.78);
  function along(f: Flight, t: number, into: THREE.Vector3) {
    const go = Math.min(1, t / 0.84);
    const eased = 1 - (1 - go) ** 1.7;
    const arc = Math.sin(Math.PI * eased);
    into.lerpVectors(MOUTH, f.to, eased);
    into.y += arc * f.rise;
    into.x += arc * f.fling;
    into.z += arc * 1.2 + eased * f.out * (1 - smoothstep(t, 0.84, 1));
    return into;
  }

  /**
   * Picks a throw for each block that touches none of those thrown before it. It tries
   * throws at random against the true turned shape of every block, one block a frame,
   * while the box is still rattling.
   */
  async function planFlights(places: THREE.Vector3[]) {
    const STEP = 20;
    const poses: OBB[][] = []; // where each block is, every STEP ms of its own flight
    const turn = new THREE.Matrix4();
    const pose = (f: Flight, t: number) => {
      const box = new OBB();
      along(f, t, box.center);
      box.halfSize.set(0.51, 0.51, DEPTH / 2 + 0.01).multiplyScalar(grown(t));
      const u = unspun(t);
      box.rotation.setFromMatrix4(turn.makeRotationFromEuler(new THREE.Euler(f.spin.x * u, f.spin.y * u, f.spin.z * u)));
      return box;
    };
    const flights: Flight[] = [];
    const last = Math.ceil(FLIGHT / STEP);
    for (const [i, to] of places.entries()) {
      let best: { f: Flight; path: OBB[] } | null = null;
      let least = Infinity;
      for (let go = 1; go <= 1200 && least > 0; go++) {
        if (go % 100 === 0) await after(1); // a hard one: carry on in the next frame
        const f: Flight = {
          to,
          rise: rand(2.4, 5.6),
          fling: rand(-3, 3),
          out: rand(1.3, 2.4),
          spin: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(8),
        };
        const path: OBB[] = [];
        let bad = 0;
        for (let k = 0; k <= last && bad < least; k++) {
          const mine = (path[k] = pose(f, Math.min(1, (k * STEP) / FLIGHT)));
          for (let j = 0; j < i; j++) {
            const other = poses[j][Math.min(last, k + Math.round(((i - j) * GAP) / STEP))];
            if (mine.center.distanceToSquared(other.center) < 2.7 && mine.intersectsOBB(other)) bad++;
          }
        }
        if (bad < least) {
          least = bad;
          best = { f, path };
        }
      }
      flights.push(best!.f);
      poses.push(best!.path);
      await after(1);
    }
    return flights;
  }


  // The name of a group, on a board fixed across its four blocks.
  const boards = o.groupNames.map((name) => {
    const w = 4 * PITCH - 0.26;
    const h = 0.29;
    const label = paint(2048, Math.round((2048 * h) / w), (c) => {
      c.fillStyle = INK;
      c.fillRect(0, 0, 2048, 400);
      c.fillStyle = SNOW;
      c.font = '800 82px Archivo';
      c.fillText(name, 1024, (2048 * h) / w / 2 + 5);
    });
    const plain = new THREE.MeshStandardMaterial({ color: INK, roughness: 0.6 });
    const front = new THREE.MeshStandardMaterial({ map: label.texture, roughness: 0.6 });
    const mesh = solid(new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.09, 3, 0.03), [plain, plain, plain, plain, front, plain]));
    mesh.visible = false;
    scene.add(mesh);
    return mesh;
  });

  // Scraps of wrapping paper for the end.
  const SCRAPS = 170;
  const scraps = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.17, 0.24), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.5 }), SCRAPS);
  scraps.visible = false;
  scraps.frustumCulled = false;
  const bits = Array.from({ length: SCRAPS }, (_, i) => {
    scraps.setColorAt(i, new THREE.Color([BERRY, GOLD, SNOW, '#86C6F0', '#F497AE'][i % 5]));
    return { p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Vector3(), s: new THREE.Vector3() };
  });
  scene.add(scraps);
  function throwScraps(width: number, height: number) {
    scraps.visible = true;
    for (const b of bits) {
      b.p.set(rand(-width / 2, width / 2), rand(0, height * 0.6), WALL_Z - rand(0.4, 1.2));
      b.v.set(b.p.x * rand(0.3, 0.9) + rand(-1.5, 1.5), rand(6, 13), rand(-0.6, 3));
      b.r.set(rand(0, 6), rand(0, 6), rand(0, 6));
      b.s.set(rand(-7, 7), rand(-7, 7), rand(-5, 5));
    }
  }

  // ------------------------------------------------------------ the greeting in the sky

  const greeting = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ transparent: true, fog: false, toneMapped: false, depthWrite: false, opacity: 0 }),
  );
  scene.add(greeting);
  let greetingText = '';
  let greetingRatio = 1;

  function drawGreeting(lines: string[]) {
    if (greetingText === lines.join('/')) return;
    greetingText = lines.join('/');
    const size = 300;
    const probe = document.createElement('canvas').getContext('2d')!;
    probe.font = `900 ${size}px Archivo`;
    probe.letterSpacing = '-9px';
    const sizes = lines.map((l) => probe.measureText(l));
    // A line with an accent on a capital needs more room over it.
    let y = sizes[0].actualBoundingBoxAscent + 12;
    const baselines = sizes.map((m, i) => (i ? (y += Math.max(size * 0.86, m.actualBoundingBoxAscent + size * 0.12)) : y));
    const w = Math.ceil(Math.max(...sizes.map((m) => m.width))) + 40;
    const h = Math.ceil(y + size * 0.26);
    const material = greeting.material as THREE.MeshBasicMaterial;
    material.map?.dispose();
    material.map = paint(w, h, (c) => {
      c.font = `900 ${size}px Archivo`;
      c.letterSpacing = '-9px';
      c.textBaseline = 'alphabetic';
      c.fillStyle = SNOW;
      if (stage === 'end') {
        c.shadowColor = 'rgba(3, 32, 42, .85)';
        c.shadowBlur = 34;
      }
      lines.forEach((l, i) => c.fillText(l, w / 2, baselines[i]));
    }).texture;
    material.needsUpdate = true;
    greetingRatio = w / h;
  }

  // ------------------------------------------------------------ the camera

  interface Frame { c: THREE.Vector3; dist: number; tilt: number; shift: number }
  let W = 1;
  let H = 1;
  let stage: 'wrapped' | 'puzzle' | 'end' = 'wrapped';
  let notePx = 230;

  const tall = () => W / H < 0.85;
  const lines = () => (tall() ? o.message.map((w) => [w]) : [o.message.slice(0, 2), o.message.slice(2)]);
  const lineWidth = (l: string[]) => l.join('').length * PITCH + (l.length - 1) * 0.55;
  const endSize = () => ({ w: Math.max(...lines().map(lineWidth)), h: lines().length * PITCH });

  /** Stands far enough back that a w by h thing fills the page between the margins given. */
  function fit(c: THREE.Vector3, w: number, h: number, near: number, tilt: number, top: number, bottom: number, sidePad: number): Frame {
    const room = H - top - bottom;
    const across = (w * W) / (W - 2 * sidePad) / (2 * TAN * (W / H));
    const down = (h * H) / room / (2 * TAN);
    return { c, dist: Math.max(across, down) + near, tilt, shift: H / 2 - (top + room / 2) };
  }
  function frameFor(s: typeof stage): Frame {
    if (s === 'wrapped') {
      return tall()
        ? fit(new THREE.Vector3(0, 1.75, GIFT_Z), 4.7, 4.3, 1.6, 0.1, H * 0.4, H * 0.15, 22)
        : fit(new THREE.Vector3(0, 1.7, GIFT_Z), 5, 4.2, 1.4, 0.085, H * 0.36, H * 0.14, 20);
    }
    if (s === 'puzzle') {
      return fit(new THREE.Vector3(0, 2 * PITCH - 0.02, WALL_Z), 4 * PITCH, 4 * PITCH, DEPTH / 2, 0.05, Math.max(84, H * 0.15), Math.max(92, H * 0.14), W < 420 ? 12 : 24);
    }
    const { w, h } = endSize();
    return fit(new THREE.Vector3(0, h / 2 - 0.02, WALL_Z), w, h, DEPTH / 2, 0.05, H * (tall() ? 0.2 : 0.26), notePx + (H < 480 ? 26 : 46), tall() ? 22 : Math.max(24, W * 0.1));
  }

  const now: Frame = { c: new THREE.Vector3(0, 3.4, GIFT_Z), dist: 34, tilt: 0.3, shift: 0 };
  const lean = { x: 0, y: 0, toX: 0, toY: 0 };
  let shake = 0;

  function aim(cam: THREE.PerspectiveCamera, f: Frame, x = 0, y = 0) {
    cam.aspect = W / H;
    cam.position.set(f.c.x + x, f.c.y + Math.sin(f.tilt) * f.dist + y, f.c.z + Math.cos(f.tilt) * f.dist);
    cam.lookAt(f.c);
    cam.setViewOffset(W, H, 0, f.shift, W, H);
    cam.updateMatrixWorld();
  }
  let frameTurn = 0;
  function goTo(s: typeof stage, ms: number, curve = ease.inOut) {
    stage = s;
    const turn = ++frameTurn;
    const from = { ...now, c: now.c.clone() };
    return tween(ms, (t) => {
      if (turn !== frameTurn) return;
      const to = frameFor(s);
      now.c.lerpVectors(from.c, to.c, t);
      now.dist = lerp(from.dist, to.dist, t);
      now.tilt = lerp(from.tilt, to.tilt, t);
      now.shift = lerp(from.shift, to.shift, t);
    }, curve).then(() => settle());
  }

  function hangGreeting() {
    const end = stage === 'end';
    drawGreeting(end ? [o.farewell] : tall() ? o.greeting : [o.greeting.join(' ')]);
    const f = frameFor(end ? 'end' : 'wrapped');
    aim(still, f);
    const z = -3.4;
    const want = end
      ? { x: W / 2, y: H * (tall() ? 0.115 : 0.135), w: Math.min(W - 48, H * (tall() ? 0.13 : 0.165) * greetingRatio) }
      : tall()
        ? { x: W / 2, y: H * 0.25, w: Math.min(W - 40, H * 0.27 * greetingRatio) }
        : { x: W / 2, y: H * 0.205, w: Math.min(W * 0.86, H * 0.27 * greetingRatio) };
    const a = new THREE.Vector3((want.x / W) * 2 - 1, 1 - (want.y / H) * 2, 0.5).unproject(still).sub(still.position).normalize();
    const reach = (z - still.position.z) / a.z;
    greeting.position.copy(still.position).addScaledVector(a, reach);
    greeting.quaternion.copy(still.quaternion);
    const ahead = new THREE.Vector3(0, 0, -1).applyQuaternion(still.quaternion).dot(greeting.position.clone().sub(still.position));
    const unit = (2 * TAN * ahead) / H;
    greeting.scale.set(want.w * unit, (want.w * unit) / greetingRatio, 1);
  }

  let onSettle = () => {};
  function settle() {
    aim(still, frameFor(stage));
    onSettle();
  }
  function rectOf(c: THREE.Vector3, w: number, h: number): Rect {
    const a = new THREE.Vector3(c.x - w / 2, c.y + h / 2, c.z).project(still);
    const b = new THREE.Vector3(c.x + w / 2, c.y - h / 2, c.z).project(still);
    const x = ((a.x + 1) / 2) * W;
    const y = ((1 - a.y) / 2) * H;
    return { x, y, w: ((b.x + 1) / 2) * W - x, h: ((1 - b.y) / 2) * H - y };
  }

  function resize() {
    W = canvas.clientWidth || innerWidth;
    H = canvas.clientHeight || innerHeight;
    renderer.setSize(W, H, false);
    px.value = (H * renderer.getPixelRatio()) / (2 * TAN);
    const spread = clamp((W / H) * 0.95, 0.86, 1.9);
    heroes.forEach((h) => {
      const x = h.spec.x * spread;
      h.group.position.set(x, heightAt(x, h.spec.z) - 0.25, h.spec.z);
      h.group.scale.setScalar(tall() ? 1 : 0.8);
    });
    hangGreeting();
    if (stage === 'end' && blocks[0].solved) setLockup();
    if (arrived) {
      const f = frameFor(stage);
      now.c.copy(f.c);
      Object.assign(now, { dist: f.dist, tilt: f.tilt, shift: f.shift });
    }
    settle();
  }

  // ------------------------------------------------------------ every frame

  let last = performance.now();
  let slow = 0;
  function frame(stamp: number) {
    requestAnimationFrame(frame);
    const ms = Math.min(50, stamp - last);
    last = stamp;
    if (document.hidden) return;

    // A device that keeps missing frames gets fewer pixels to draw, never fewer than one to one.
    slow = clamp(slow + (ms > 24 ? 1 : -0.6), 0, 60);
    if (slow === 60 && renderer.getPixelRatio() > 1) {
      slow = 0;
      renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() * 0.8));
      renderer.setSize(W, H, false);
      px.value = (H * renderer.getPixelRatio()) / (2 * TAN);
    }
    clock += ms;
    const dt = ms / 1000;
    time.value += dt;
    for (const step of running) if (!step(clock)) running.delete(step);

    for (const b of blocks) {
      b.pushTo = b.picked ? 0.62 : b.hover && !b.solved ? 0.16 : 0;
      b.pushSpeed += ((b.pushTo - b.push) * 260 - b.pushSpeed * 20) * dt;
      b.push += b.pushSpeed * dt;
      b.mesh.position.set(b.at.x, b.at.y, b.at.z + b.push + b.lift);
      if (!b.solved) b.toneTo.copy(b.picked ? picked : cream);
      b.tone.lerp(b.toneTo, 1 - Math.exp(-dt * 16));
      b.front.color.copy(b.tone);
      b.sides.color.copy(b.tone);
    }

    for (let i = 0; i < PUFFS; i++) {
      if (puff.life[i] <= 0) continue;
      puff.life[i] = Math.max(0, puff.life[i] - dt * 1.25);
      const v = puff.vel[i];
      v.multiplyScalar(1 - dt * 2.4);
      v.y -= dt * 1.4;
      puff.pos[i * 3] += v.x * dt;
      puff.pos[i * 3 + 1] = Math.max(0.03, puff.pos[i * 3 + 1] + v.y * dt);
      puff.pos[i * 3 + 2] += v.z * dt;
      if (puff.life[i] === 0) puff.pos[i * 3 + 1] = -50;
    }
    puff.geometry.attributes.position.needsUpdate = true;
    puff.geometry.attributes.aLife.needsUpdate = true;

    if (scraps.visible) {
      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const e = new THREE.Euler();
      const one = new THREE.Vector3(1, 1, 1);
      bits.forEach((b, i) => {
        if (b.p.y > 0.03 || b.v.y > 0) {
          b.v.x *= 1 - dt * 1.1;
          b.v.z *= 1 - dt * 1.1;
          b.v.y = Math.max(-1.9, b.v.y - dt * 11);
          b.p.addScaledVector(b.v, dt);
          b.p.x += Math.sin(time.value * 3 + i) * dt * 0.5;
          b.r.addScaledVector(b.s, dt);
          if (b.p.y <= 0.03) {
            b.p.y = 0.03;
            b.r.set(-Math.PI / 2 + 0.1, 0, b.r.z);
          }
        }
        scraps.setMatrixAt(i, m.compose(b.p, q.setFromEuler(e.set(b.r.x, b.r.y, b.r.z)), one));
      });
      scraps.instanceMatrix.needsUpdate = true;
    }

    // The bow stirs a little until somebody takes hold of it.
    if (stage === 'wrapped' && !held) {
      const breath = Math.max(0, Math.sin(time.value * 2.1)) ** 6;
      loops.forEach((l, i) => (l.rotation.z = breath * 0.09 * (i % 2 ? 1 : -1)));
      tails[1].scale.y = 1 + breath * 0.1;
    }
    heroes.forEach((h, i) => (h.shine.scale.setScalar(3.2 + 0.4 * Math.sin(time.value * 2 + i))));

    lean.x += (lean.toX - lean.x) * (1 - Math.exp(-dt * 3));
    lean.y += (lean.toY - lean.y) * (1 - Math.exp(-dt * 3));
    shake *= Math.exp(-dt * 7);
    const amount = stage === 'puzzle' ? 0.45 : 1;
    aim(camera, now, lean.x * amount + rand(-1, 1) * shake, lean.y * 0.4 * amount + rand(-1, 1) * shake);
    renderer.render(scene, camera);
  }

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    lean.toX = (e.clientX / innerWidth - 0.5) * 1.7;
    lean.toY = (0.5 - e.clientY / innerHeight) * 1.2;
  });

  let held = false;
  let arrived = false;

  // ------------------------------------------------------------ what the page asks for

  function layout(spots: { row: number; col: number }[]) {
    const moves = blocks
      .map((b, k) => ({ b, to: wallSpot(spots[k].row, spots[k].col) }))
      .filter(({ b, to }) => b.at.distanceTo(to) > 0.01);
    if (moves.length) sound.clack(0.6, 1.1, 0.16);
    return Promise.all(route(moves, 720, 0).map(carry));
  }

  function lockupSpots() {
    const all: THREE.Vector3[] = [];
    const rows = lines();
    rows.forEach((words, r) => {
      let x = -lineWidth(words) / 2 + PITCH / 2;
      for (const word of words) {
        for (const _ of word) {
          all.push(new THREE.Vector3(x, (rows.length - 1 - r) * PITCH + 0.5, WALL_Z));
          x += PITCH;
        }
        x += 0.55;
      }
    });
    return all;
  }
  function setLockup() {
    const spots = lockupSpots();
    for (const b of blocks) {
      b.move++;
      b.at.copy(spots[b.spec.order]);
    }
  }
  const inOrder = [...blocks].sort((a, b) => a.spec.order - b.spec.order);

  const view = {
    set onSettle(fn: () => void) {
      onSettle = fn;
      settle();
    },
    tileRects: () => blocks.map((b) => rectOf(new THREE.Vector3(b.at.x, b.at.y, b.at.z + DEPTH / 2), 1, 1)),
    giftRect: () => rectOf(new THREE.Vector3(0, 1.75, GIFT_Z), 4.4, 3.9),

    async arrive() {
      const words = greeting.material as THREE.MeshBasicMaterial;
      tween(1400, (t) => (words.opacity = t), ease.inOut, 900);
      await goTo('wrapped', 2600, ease.out);
      arrived = true;
    },
    grab: () => void (held = true),
    pull,
    async letGo(p: number) {
      await tween(420, (t) => pull(p * (1 - t)), ease.back);
      held = false;
    },

    async open(from: number, spots: { row: number; col: number }[]) {
      const queue = blocks.map((b, i) => ({ b, to: wallSpot(spots[i].row, spots[i].col), row: spots[i].row, turn: [1, 0, 3, 2][spots[i].col] }));
      // Bottom row first, and never into a gap between two that are already there.
      queue.sort((a, b) => b.row - a.row || a.turn - b.turn);
      const planned = planFlights(queue.map((q) => q.to));
      held = true;
      sound.ribbon();
      await tween(260 * (1 - from) + 60, (t) => pull(lerp(from, 1, t)), ease.in);
      tween(420, (t) => {
        bow.scale.setScalar(Math.max(0.001, 1 - t));
        bow.position.y = 0.64 + 1.3 * t;
        bow.rotation.y = 0.14 + t * 3;
      }, ease.in);
      const undo = (m: THREE.Mesh, axis: 'x' | 'z', delay: number) =>
        tween(320, (t) => (m.scale[axis] = Math.max(0.001, 1 - t)), ease.in, delay);
      undo(lidSashes[0], 'z', 120);
      undo(lidSashes[1], 'x', 160);
      sashes.forEach((s, i) => tween(360, (t) => (s.scale.y = Math.max(0.001, 1 - t)), ease.in, 330 + i * 50));
      await after(640);
      bow.visible = false;
      [...sashes, ...lidSashes].forEach((s) => (s.visible = false));

      // It has something in it.
      shaft.visible = true;
      await tween(720, (t) => {
        const rattle = Math.sin(t * 60) * t;
        gift.rotation.z = rattle * 0.022;
        gift.position.x = rattle * 0.025;
        lid.position.y = 1.98 + 0.09 * Math.abs(Math.sin(t * 34)) * t;
        ember.intensity = 34 * t * t;
        const squash = smoothstep(t, 0.8, 1) * 0.1;
        gift.scale.set(1 + squash * 0.5, 1 - squash, 1 + squash * 0.5);
      }, ease.linear);

      sound.lid();
      shake = 0.11;
      powder(0, GIFT_Z + 1.4, 70, 2.1);
      tween(420, (t) => {
        gift.scale.set(lerp(1.05, 1, t), lerp(0.9, 1, t), lerp(1.05, 1, t));
        gift.rotation.z = gift.position.x = 0;
      }, ease.back);
      tween(1300, (t) => {
        lid.position.set(-2.6 * t, 1.98 + 15 * t, -3 * t);
        lid.rotation.set(t * 5, t * 2, t * 4);
      }, ease.out).then(() => (lid.visible = false));
      tween(300, (t) => {
        shaftOn.value = t;
        ember.intensity = lerp(34, 110, t);
      }, ease.out).then(() =>
        tween(2100, (t) => {
          shaftOn.value = Math.max(0, 1 - t * 1.25);
          ember.intensity = lerp(110, 16, t);
        }),
      );
      // Then the empty box hops out of the way, still glowing.
      const aside = async () => {
        await after(1750);
        shaft.visible = false;
        for (const [from, to] of [[0, -3.4], [-3.4, -6.6]]) {
          await tween(430, (t) => {
            const arc = Math.sin(Math.PI * t);
            gift.position.set(lerp(from, to, t), arc * 0.7, GIFT_Z + (to / 6.6) * 0.8 * t);
            gift.rotation.z = arc * 0.1;
            ember.position.x = gift.position.x;
          }, ease.linear);
          powder(to, gift.position.z + 1.4, 14);
          sound.clack(0, 0.4, 0.12);
        }
      };
      aside();
      tween(1500, (t) => (aurora.value = lerp(0.42, 0.5, t)));
      const words = greeting.material as THREE.MeshBasicMaterial;
      const home = greeting.position.y;
      tween(700, (t) => {
        words.opacity = 1 - t;
        greeting.position.y = home + t * 2;
      }, ease.in).then(() => (greeting.visible = false));
      const camera = goTo('puzzle', 1900);

      // Out they come, bottom row first.
      const flights = await planned;
      const landings = queue.map(({ b, to, row }, i) => {
        const delay = 90 + i * GAP;
        const mine = flights[i];
        b.at.copy(MOUTH);
        return tween(FLIGHT, (t) => {
          b.mesh.visible = true;
          along(mine, t, b.at);
          b.mesh.scale.setScalar(grown(t));
          b.mesh.rotation.set(mine.spin.x * unspun(t), mine.spin.y * unspun(t), mine.spin.z * unspun(t));
        }, ease.linear, delay).then(() => {
          sound.clack(0, 0.82 + (3 - row) * 0.13 + rand(-0.04, 0.04), 0.26);
          if (row === 3) powder(to.x, WALL_Z + 0.3, 12, 0.8);
        });
      });
      await Promise.all([...landings, camera]);
      settle();
    },

    layout,
    /** Lines the buttons up with the blocks again. */
    settle,
    pick(i: number, on: boolean) {
      if (blocks[i].picked !== on) sound.clack(0, on ? 1.5 : 1.15, 0.16);
      blocks[i].picked = on;
    },
    hover(i: number, on: boolean) {
      blocks[i].hover = on;
    },
    async miss(list: number[]) {
      sound.wrong();
      await tween(430, (t) => {
        for (const i of list) blocks[i].mesh.rotation.z = Math.sin(t * Math.PI * 5) * 0.09 * (1 - t);
      }, ease.linear);
    },

    async solve(group: number, row: number, count: number) {
      const mine = inOrder.filter((b) => b.spec.group === group);
      const color = new THREE.Color(PAINT[group]);
      sound.solved(count);
      lightTree(group);
      const was = aurora.value;
      tween(2200, (t) => (aurora.value = lerp(was, 0.5 + count * 0.16, t)));
      await Promise.all(
        mine.map((b, i) => {
          let turned = false;
          b.picked = false;
          return tween(760, (t) => {
            b.mesh.rotation.x = -Math.PI * 2 * crossed(t);
            b.lift = lifted(t) * 1.2; // apart from the spring, which would drag it back
            if (t > 0.42 && !turned) {
              turned = true;
              b.solved = true;
              b.toneTo.copy(color);
              b.tone.copy(color);
              b.face.redraw((c) => drawWord(c, b.spec.word, true));
            }
          }, ease.linear, i * 85).then(() => void (b.mesh.rotation.x = 0));
        }),
      );
      const board = boards[group];
      const y = wallSpot(row, 0).y - 0.29;
      board.visible = true;
      await tween(300, (t) => {
        board.position.set(0, y + (1 - t) * 0.9, WALL_Z + DEPTH / 2 + 0.05 + (1 - t) * 2.4);
        board.rotation.x = (1 - t) * 0.8;
      }, ease.in);
      board.userData.row = row;
      shake = 0.025;
      sound.clack(0, 0.7, 0.4);
    },
    /** Puts the solved rows in the order that spells the message. */
    async reorder(rows: number[]) {
      const moves: Promise<unknown>[] = [];
      let moving = 0;
      boards.forEach((board, g) => {
        const from = board.position.y;
        const to = wallSpot(rows[g], 0).y - 0.29;
        if (Math.abs(from - to) < 0.01) return;
        const out = 1 + moving++ * 1.05;
        const z = board.position.z;
        moves.push(tween(820, (t) => board.position.set(0, lerp(from, to, crossed(t)), z + lifted(t) * out), ease.linear));
        for (const b of blocks.filter((k) => k.spec.group === g)) {
          moves.push(carry({ b, to: new THREE.Vector3(b.at.x, wallSpot(rows[g], 0).y, WALL_Z), ms: 820, delay: 0, out, tumble: 0 }));
        }
      });
      if (moves.length) sound.clack(0.76, 0.8, 0.3);
      await Promise.all(moves);
    },

    /** The ending. Settles when the last note of the carol lands. */
    async carol(noteHeight: number) {
      notePx = noteHeight;
      boards.forEach((board, i) => {
        const from = board.position.clone();
        tween(620, (t) => {
          board.position.set(from.x, from.y - 5 * t * t, from.z + 1.6 * t);
          board.rotation.x = t * 2.4;
        }, ease.linear, (3 - i) * 90).then(() => (board.visible = false));
      });
      await after(700);
      sound.carol();
      const beat = BEAT * 1000;
      inOrder.forEach((b, i) => {
        tween(470, (t) => {
          b.mesh.rotation.x = Math.PI * crossed(t);
          b.lift = lifted(t) * 1.2;
        }, ease.linear, Math.max(0, LETTER_BEATS[i] * beat - 110));
      });
      // Then up they all go, out of sight, top row first, and down again one at a
      // time into the message, bottom row first. Straight up and straight down, so
      // there is never one in another's way.
      const spots = lockupSpots();
      const start = 12.5 * beat;
      const SKY = 13;
      inOrder.forEach((b, i) => {
        const turn = ++b.move;
        const from = b.at.y;
        tween(620, (t) => {
          if (b.move !== turn) return;
          b.at.y = from + SKY * t;
          b.mesh.visible = t < 1;
        }, ease.in, start + Math.floor(i / 4) * 95 + (i % 4) * 14);
      });
      const falling = inOrder.map((b, i) => ({ b, to: spots[i] })).sort((p, q) => p.to.y - q.to.y || p.to.x - q.to.x);
      const gone = start + 3 * 95 + 3 * 14 + 620;
      const first = gone + 30 + 517;
      const each = (21.2 * beat - first) / 15;
      falling.forEach(({ b, to }, i) => {
        const turn = b.move;
        let down = false;
        tween(760, (t) => {
          if (b.move !== turn) return;
          b.mesh.visible = true;
          const drop = Math.min(1, t / 0.68);
          const after = clamp((t - 0.68) / 0.32, 0, 1);
          b.at.set(to.x, to.y + SKY * (1 - drop * drop) + Math.sin(Math.PI * after) * 0.1 * (1 - after), WALL_Z);
          if (drop === 1 && !down) {
            down = true;
            sound.clack(0, 0.9 + to.y * 0.12, 0.16);
            if (to.y < 0.6) powder(to.x, WALL_Z + 0.3, 16, 0.95);
          }
        }, ease.linear, first + i * each - 517);
      });
      after(start + 350).then(() => goTo('end', 7.4 * beat));
      const boxAt = gift.position.x;
      tween(700, (t) => {
        gift.position.x = lerp(boxAt, boxAt - 4.4, t);
        gift.position.y = Math.sin(Math.PI * t) * 0.8;
        ember.position.x = gift.position.x;
      }, ease.linear, start);
      const was = aurora.value;
      tween(LAST_BEAT * beat, (t) => (aurora.value = lerp(was, 1.3, t)), ease.in);
      await after(LAST_BEAT * beat);

      const { w, h } = endSize();
      throwScraps(w, h);
      shake = 0.06;
      tween(500, (t) => (aurora.value = lerp(1.3, 1.9, t)), ease.out).then(() => tween(3000, (t) => (aurora.value = lerp(1.9, 1.35, t))));
      hangGreeting();
      greeting.visible = true;
      tween(1100, (t) => ((greeting.material as THREE.MeshBasicMaterial).opacity = t), ease.inOut, 250);
    },
  };

  new ResizeObserver(resize).observe(canvas);
  resize();
  renderer.compile(scene, camera);
  requestAnimationFrame(frame);
  return view;
}
