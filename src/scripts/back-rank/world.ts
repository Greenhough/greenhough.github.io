// Middle-earth, as seen from the board: the board stands on a crag. Mordor is
// in front of the West (-z) and Minas Tirith is behind it (+z).
import * as THREE from 'three';
import { AIR, BUMP, NOISE, uNoise } from './glsl';

export const DOOM = new THREE.Vector3(-25, -26, -84);
export const DOOM_TOP = new THREE.Vector3(-25, -2.2, -84);
export const TOWER = new THREE.Vector3(15.5, -25, -58);
/** It stands taller in the opening shot than it does over the board. */
export const TOWER_TALL = 31, TOWER_PLAY = 17.6;
export const EYE = new THREE.Vector3(TOWER.x, TOWER.y + 1.004 * TOWER_PLAY, TOWER.z);
export const CITY = new THREE.Vector3(-9.5, -26, 60);

type U<T = number> = { value: T };
export interface Air { uT: U; uShadow: U; uFlash: U; uNoise: { value: THREE.Texture } }

// The same noise as the shaders have, near enough, for shaping the ground.
const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const noise = (x: number, y: number) => {
  const i = Math.floor(x), j = Math.floor(y);
  let u = x - i, v = y - j;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
};
const fbm = (x: number, y: number, n = 5) => {
  let s = 0, a = 0.5;
  for (let i = 0; i < n; i++) {
    s += a * noise(x, y);
    [x, y] = [1.6 * x - 1.2 * y + 7.1, 1.2 * x + 1.6 * y + 7.1];
    a *= 0.5;
  }
  return s;
};
const ridged = (x: number, y: number, n = 5) => {
  let s = 0, a = 0.55, w = 1;
  for (let i = 0; i < n; i++) {
    let r = 1 - Math.abs(noise(x, y) * 2 - 1);
    r *= r * w;
    w = Math.min(1, r * 1.8);
    s += r * a;
    [x, y] = [1.6 * x - 1.2 * y + 3.7, 1.2 * x + 1.6 * y + 1.9];
    a *= 0.5;
  }
  return s;
};
const { smoothstep, clamp, lerp } = THREE.MathUtils;

export function groundAt(x: number, z: number) {
  const plain = -26 + 2.4 * (fbm(x * 0.05 + 4, z * 0.05) - 0.5) + 0.7 * (fbm(x * 0.25, z * 0.25 + 9, 3) - 0.5);
  let h = plain;
  // The crag under the board.
  const a = Math.atan2(z, x);
  const r = Math.max(Math.abs(x) * 0.86, Math.abs(z)) * 0.6 + Math.hypot(x * 0.86, z) * 0.4 + 1.6 * (fbm(Math.cos(a) * 2 + 5, Math.sin(a) * 2 + 5, 3) - 0.5);
  if (r < 26) {
    const t = clamp((r - 6.1) / 19, 0, 1);
    const ledge = 1.7 * (ridged(x * 0.22 + 3, z * 0.22, 4) - 0.4) * smoothstep(t, 0, 0.12) * (1 - t);
    const top = -0.95 + 0.25 * (fbm(x * 0.7, z * 0.7, 3) - 0.5);
    h = lerp(top, plain, 1 - (1 - t) ** 3.4) + ledge * 2;
  }
  // The Mountains of Shadow, with the pass through them.
  const line = -41 + 5 * Math.sin(x * 0.045 + 1) + 6 * (fbm(x * 0.06, 3, 3) - 0.5);
  const near = Math.exp(-(((z - line) / 7.5) ** 2));
  const pass = 1 - 0.86 * Math.exp(-(((x - 1) / 7) ** 2));
  const wall = ridged(x * 0.07 + 2, z * 0.08, 7);
  h += near * pass * (4 + 23 * wall + 5 * ridged(x * 0.31, z * 0.31, 4) * wall);
  // Gorgoroth behind them is higher and broken.
  h += smoothstep(-z, 46, 60) * (1.5 + 5 * ridged(x * 0.06, z * 0.06, 5));
  // Mount Doom.
  const d = Math.hypot(x - DOOM.x, z - DOOM.z);
  if (d < 34) {
    const cone = 25 * Math.exp(-((d / 13.5) ** 1.15)) + 2.4 * (ridged(Math.atan2(z - DOOM.z, x - DOOM.x) * 3.2, d * 0.05, 4) - 0.4) * smoothstep(d, 2, 9);
    h = Math.max(h, -25 + cone - 3.6 * smoothstep(3.0, d, 0) * (d < 3 ? 1 : 0));
  }
  // The White Mountains behind the city, and Mindolluin close over it.
  const south = Math.exp(-(((z - 84 - 5 * Math.sin(x * 0.05)) / 15) ** 2));
  h += south * (8 + 30 * ridged(x * 0.045 + 8, z * 0.05 + 2, 7) + 5 * ridged(x * 0.2, z * 0.2, 4));
  const m = Math.hypot(x - CITY.x + 5, z - CITY.z - 17);
  h += 38 * Math.exp(-((m / 13) ** 2)) * (0.55 + 0.7 * ridged(x * 0.1, z * 0.1, 6));
  return h;
}

export function createWorld(air: Air, towers: { city: THREE.BufferGeometry; dark: THREE.BufferGeometry }, detail: number) {
  const group = new THREE.Group();

  // ---------------------------------------------------------------- sky

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(420, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { ...air },
      vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: /* glsl */ `
        varying vec3 vD; ${NOISE} ${AIR}
        void main(){
          vec3 d = normalize(vD);
          float up = max(d.y, 0.), east = smoothstep(.35, -1., d.z);
          vec3 base = airColour(d);
          vec3 zenith = mix(vec3(.15, .25, .40), vec3(.010, .013, .024), smoothstep(0., .62, uShadow));
          vec3 col = mix(base * 1.05, zenith, smoothstep(.0, .5, up));
          // Dawn is behind you.
          vec3 sun = normalize(vec3(-.55, .16, .82));
          float s = max(dot(d, sun), 0.);
          col += (vec3(1.5, .78, .32) * pow(s, 9.) * .34 + vec3(2.6, 1.9, 1.1) * pow(s, 260.) * 2.4) * (1. - .93 * smoothstep(.1, .9, uShadow));
          // The dark that comes out of Mordor.
          vec2 p = d.xz / (d.y + .16);
          float w = fbm(p * .55 + vec2(uT * .010, uT * .022));
          float c = fbm(p * .9 + 1.8 * w + vec2(0., uT * .03));
          float reach = mix(.62, .22, uShadow) - .30 * east * (.3 + .7 * uShadow);
          float cover = smoothstep(reach, reach + .30, c);
          float lit = smoothstep(.3, .9, fbm(p * 1.5 + 2.6 * w - uT * .012));
          vec3 toDoom = normalize(vec3(${DOOM.x.toFixed(1)}, 6., ${DOOM.z.toFixed(1)}));
          float fire = pow(max(dot(d, toDoom), 0.), 10.) + .30 * pow(max(dot(d, normalize(vec3(.26, .02, -1.))), 0.), 14.);
          vec3 cloud = mix(vec3(.62, .50, .42), vec3(.022, .020, .026), smoothstep(.0, .62, uShadow + .4 * east));
          cloud *= .45 + .9 * lit;
          cloud += vec3(1.5, .30, .05) * fire * (.25 + lit) * (.35 + .75 * uShadow);
          cloud += vec3(.75, .70, .95) * uFlash * lit * lit * east;
          col = mix(col, cloud, cover * smoothstep(-.02, .12, d.y));
          col = mix(airColour(d), col, smoothstep(-.04, .09, d.y));
          gl_FragColor = vec4(max(col, 0.), 1.);
        }`,
    }),
  );
  sky.renderOrder = 3; // last of the solid things, so only what shows is worked out
  sky.frustumCulled = false;
  group.add(sky);

  // ---------------------------------------------------------------- land

  {
    // Finer near the middle, where it is looked at.
    const n = detail;
    const pos = new Float32Array((n + 1) * (n + 1) * 3);
    const warp = (t: number) => Math.sign(t) * (0.32 * Math.abs(t) + 0.68 * Math.abs(t) ** 2.4) * 150;
    for (let j = 0, k = 0; j <= n; j++) {
      for (let i = 0; i <= n; i++, k += 3) {
        const x = warp((i / n) * 2 - 1), z = warp((j / n) * 2 - 1);
        pos[k] = x;
        pos[k + 1] = groundAt(x, z);
        pos[k + 2] = z;
      }
    }
    const index = new Uint32Array(n * n * 6);
    for (let j = 0, k = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const a = j * (n + 1) + i, b = a + n + 1;
        index.set([a, b, a + 1, a + 1, b, b + 1], k);
        k += 6;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setIndex(new THREE.BufferAttribute(index, 1));
    g.computeVertexNormals();
    const land = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        uniforms: { ...air },
        vertexShader: 'varying vec3 vW, vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: /* glsl */ `
          varying vec3 vW, vN; ${NOISE} ${AIR} ${BUMP}
          void main(){
            vec3 n = normalize(vN); vec2 p = vW.xz;
            float near = smoothstep(70., 12., distance(vW, cameraPosition));
            float a = fbm(p * .33), b = fbm3(p * 2.1);
            // Rock takes its grain from the way it faces.
            float rockA = .5, rockB = .5, crag = 0., gully = .5;
            float steep = smoothstep(.88, .62, normalize(vN).y + (b - .5) * .3);
            // Strata and gullies, more of them the steeper it gets.
            vec2 gx = vec2(p.x * .9 + p.y * .35, vW.y * .55), gz = vec2(p.y * .9 - p.x * .35, vW.y * .55);
            if (steep > .01) {
              rockA = fbm(vec2(p.x + p.y, vW.y * 2.2) * .8);
              if (near > 0.) rockB = mix(.5, fbm3(vec2(p.x - p.y, vW.y * 3.) * 3.1), near);
              crag = .5 * (fbm(gx * 1.1) + fbm(gz * 1.1 + 5.));
              gully = abs(fbm(p * .62 + 2.) - .5) * 2.;
            }
            float hgt = steep * (crag * 1.1 + (1. - gully) * .9) + (1. - steep) * (.10 * b + .12 * a);
            n = bump(n, vW, hgt, 1.5);
            float east = smoothstep(6., -44., p.y + 9. * (a - .5));
            float blades = fbm3(p * vec2(17., 9.)); vec3 grass = mix(vec3(.045, .060, .018), vec3(.135, .115, .045), a) * (.45 + .6 * b + .5 * blades * near);
            vec3 ash = mix(vec3(.030, .025, .024), vec3(.075, .058, .052), a) * (.6 + .8 * b);
            vec3 rock = mix(vec3(.17, .155, .14), vec3(.050, .044, .046), smoothstep(10., -30., p.y)) * (.35 + 1.2 * rockA) * (.6 + .7 * rockB) * mix(.45, 1.15, smoothstep(.05, .55, gully));
            vec3 col = mix(mix(grass, ash, east), rock, steep);
            // Fields under the city, and snow over it.
            float south = smoothstep(18., 40., p.y);
            vec2 fld = floor(p * .22 + .4 * a); col = mix(col, mix(vec3(.20, .19, .06), vec3(.10, .15, .04), hash(fld)) * (.75 + .5 * b), south * (1. - steep) * smoothstep(-22., -25., vW.y));
            float snow = smoothstep(-6. + 6. * (a - .5), 3., vW.y) * smoothstep(50., 62., p.y) * smoothstep(.35, .62, normalize(vN).y + .2 * b);
            col = mix(col, vec3(.80, .84, .92), snow);
            // The Anduin, going past.
            float river = abs(p.y - 16. - 6. * sin(p.x * .07) - 2. * sin(p.x * .19)) - 1.5 - .6 * a;
            float wet = smoothstep(.25, -.15, river) * smoothstep(-22., -24.5, vW.y);
            vec3 v = normalize(cameraPosition - vW);
            vec3 L = normalize(vec3(-.55, .5, .72));
            float day = 1. - .86 * smoothstep(0., .8, uShadow);
            float sun = max(dot(n, L), 0.);
            vec3 lit = col * (vec3(2.7, 1.95, 1.25) * sun * day + mix(vec3(.42, .46, .56), vec3(.17, .17, .22), smoothstep(0., .8, uShadow)) * (.55 + .45 * n.y));
            // Firelight from the mountain and from the Eye.
            vec3 toD = vec3(${DOOM_TOP.toArray().map((v) => v.toFixed(1)).join(',')}) - vW; float dd = length(toD);
            lit += col * vec3(6., 1.35, .22) * max(dot(n, toD / dd), 0.) * 420. / (dd * dd + 160.) * (.35 + .65 * uShadow) * smoothstep(30., -20., p.y);
            vec3 toE = vec3(${EYE.toArray().map((v) => v.toFixed(1)).join(',')}) - vW; float de = length(toE);
            lit += col * vec3(6., 1.5, .25) * max(dot(n, toE / de), 0.) * 90. / (de * de + 30.) * (.3 + .9 * uShadow);
            vec3 sheen = airColour(reflect(-v, vec3(0., 1., 0.))) * 1.5 + vec3(1.4, .9, .5) * day * pow(max(dot(reflect(-v, normalize(vec3((b - .5) * .1, 1., (a - .5) * .1))), L), 0.), 40.);
            lit = mix(lit, sheen, wet);
            // Rivers of fire down the mountain and out across the plain.
            float dm = length(p - vec2(${DOOM.x.toFixed(1)}, ${DOOM.z.toFixed(1)}));
            float ang = atan(p.y - (${DOOM.z.toFixed(1)}), p.x - (${DOOM.x.toFixed(1)}));
            float run = abs(fract(ang * 1.115 + .45 * (fbm3(vec2(dm * .14, ang * 1.5)) - .5) + .1) - .5);
            float lava = smoothstep(.055 + .02 * smoothstep(0., 20., dm), .0, run) * smoothstep(30., 6., dm);
            float net = abs(fbm(p * .11 + 3.) - .5); lava = max(lava, smoothstep(.018, .0, net) * smoothstep(-46., -58., p.y) * smoothstep(-15., -20., vW.y) * .7);
            float crater = smoothstep(3.4, 1.6, dm);
            float flow = .6 + .6 * noise(vec2(dm * 1.2 - uT * .5, ang * 9.));
            lit += (vec3(5., 1.05, .10) * lava * flow + vec3(9., 2.6, .4) * crater) * (.45 + .75 * uShadow);
            // Watchfires on the plain where the armies are.
            vec2 g = p * .55; vec2 id = floor(g); float camp = smoothstep(.56, .74, fbm3(p * .06 + 20.)) * smoothstep(2., -8., p.y) * smoothstep(-36., -26., p.y);
            float dot_ = exp(-dot(fract(g) - .5 - (hash2(id) - .5) * .7, fract(g) - .5 - (hash2(id) - .5) * .7) * 90.);
            lit += vec3(4.5, 1.5, .3) * dot_ * step(.35, hash(id + 4.)) * camp * (.55 + .45 * sin(uT * 7. * hash(id) + id.x)) * uShadow * smoothstep(-20., -23., vW.y);
            gl_FragColor = vec4(throughAir(lit, vW, cameraPosition, .0050), 1.);
          }`,
      }),
    );
    land.renderOrder = 1; // after the board and the men, who hide a lot of it
    group.add(land);
  }

  // ---------------------------------------------------------------- the two cities

  const stone = (dark: boolean) =>
    new THREE.ShaderMaterial({
      uniforms: { ...air, uFall: { value: 0 }, uGlow: { value: 1 } },
      transparent: false,
      vertexShader: `attribute vec4 shade; varying vec3 vS, vW, vN, vL; uniform float uFall;
        void main(){ vS = shade.xyz; vL = position; vec3 q = position;
          q.x += uFall * uFall * .35 * q.y * q.y; q.y -= uFall * 1.35 * (.35 + q.y * .5) ;
          vec4 w = modelMatrix * vec4(q, 1.); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `
        varying vec3 vS, vW, vN, vL; uniform float uFall, uGlow; ${NOISE} ${AIR}
        void main(){
          if (uFall > 0. && noise(vL.xy * 9. + vL.z * 7.) * .7 + .3 * vL.y < uFall * 1.1 - .15) discard;
          vec3 n = normalize(vN); float g = fbm(vL.xy * 14. + vL.z * 9.);
          vec3 col = ${dark ? 'vec3(.030, .027, .031)' : 'vec3(.80, .77, .71)'} * (.6 + .7 * g) * mix(.35, 1., vS.x);
          float day = 1. - .84 * smoothstep(0., .9, uShadow);
          vec3 L = normalize(vec3(-.55, .5, ${dark ? '.72' : '-.35'}));
          vec3 lit = col * (vec3(2.4, 1.9, 1.3) * max(dot(n, L), 0.) * day + mix(vec3(.46, .5, .6), vec3(.18, .18, .24), uShadow) * (.6 + .4 * n.y));
          ${dark
            ? `vec3 toD = normalize(vec3(-40., 6., -26.));
               lit += col * vec3(9., 2.1, .3) * pow(max(dot(n, toD), 0.), 1.) * (.4 + .7 * uShadow);
               lit += vec3(.9, .2, .03) * smoothstep(.7, 1.0, vL.y / 1.15) * max(n.y * .4 + .5, 0.) * .5 * uGlow;
               vec2 w = vec2(atan(vL.x, vL.z) * 9., vL.y * 34.); vec2 id = floor(w); vec2 f = fract(w) - .5;
               lit += vec3(5., 1.5, .25) * step(.80, hash(id)) * smoothstep(.24, .1, abs(f.x)) * smoothstep(.34, .2, abs(f.y)) * step(.12, vL.y) * uGlow;`
            : `vec2 w = vec2(atan(vL.x, vL.z) * 26., vL.y * 42.); vec2 id = floor(w); vec2 f = fract(w) - .5;
               lit += vec3(3.2, 1.9, .7) * step(.80, hash(id)) * smoothstep(.22, .1, abs(f.x)) * smoothstep(.32, .2, abs(f.y)) * step(.1, vL.y) * (.15 + .85 * uShadow);`}
          gl_FragColor = vec4(throughAir(lit, vW, cameraPosition, .0050), 1.);
        }`,
    });
  const darkStone = stone(true);
  const tower = new THREE.Mesh(towers.dark, darkStone);
  tower.position.copy(TOWER);
  tower.scale.setScalar(TOWER_TALL);
  const city = new THREE.Mesh(towers.city, stone(false));
  city.position.copy(CITY);
  city.scale.setScalar(33);
  city.rotation.y = Math.PI - 0.27;
  group.add(tower, city);

  // ---------------------------------------------------------------- the Eye

  const eyeU = { ...air, uOpen: { value: 1 }, uLook: { value: new THREE.Vector2() }, uRage: { value: 0 }, uGlare: { value: 1 } };
  const eye = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: eyeU,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: /* glsl */ `
        varying vec2 vUv; uniform float uT, uOpen, uRage, uGlare; uniform vec2 uLook; ${NOISE}
        void main(){
          vec2 p = vUv * vec2(1.55, 1.75);
          float lid = uOpen * .52 * pow(max(0., 1. - p.x * p.x), .75);
          float a = atan(p.y, p.x), r = length(p * vec2(.82, 1.5));
          float lick = fbm(vec2(a * 3.2, r * 2.6 - uT * 1.1)), lick2 = fbm3(vec2(a * 8. + 3., r * 5. - uT * 2.1));
          float body = smoothstep(.10, -.05, abs(p.y) - lid - .10 * lick * uOpen);
          vec2 q = p - uLook * vec2(.24, .10);
          float slit = smoothstep(.045, .0, abs(q.x) - .105 * (1. - .35 * uRage) * (1. - pow(min(abs(q.y) / (lid + .05), 1.), 2.)));
          float iris = exp(-dot(q, q) * 5.);
          vec3 c = mix(vec3(1.7, .20, .015), vec3(5.2, 1.75, .22), iris + .5 * lick2 * lick) * (.55 + 1.1 * lick);
          c += vec3(5., 3., .9) * smoothstep(.09, .0, abs(abs(q.x) - .13)) * iris * .7;
          c *= 1. - .985 * slit;
          float corona = exp(-max(0., abs(p.y) - lid) * (5. - 1.4 * lick)) * exp(-p.x * p.x * 1.6) * uOpen;
          float rays = pow(max(0., lick2 - .25), 1.5) * 1.6;
          float fade = smoothstep(1.5, .7, r);
          vec3 halo = vec3(1.6, .32, .035) * corona * (.35 + rays) * fade;
          gl_FragColor = vec4((c * body + halo * (1. - body)) * (.8 + .5 * uRage) * uGlare, body * .96);
        }`,
    }),
  );
  eye.position.copy(EYE);
  eye.position.z += 1.2;
  const EYE_SIZE = 7;
  eye.position.y = TOWER.y + 1.004 * TOWER_TALL;
  eye.scale.setScalar(EYE_SIZE * 1.5);
  eye.renderOrder = 5;
  group.add(eye);

  // What it is looking at: a shaft of light from there to the board.
  const beamU = { uT: air.uT, uNoise, uA: { value: 0 } };
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.42, 1, 40, 1, true).translate(0, 0.5, 0),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: beamU,
      vertexShader: 'varying vec2 vUv; varying vec3 vN, vV; void main(){ vUv = uv; vec4 m = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m; }',
      fragmentShader: /* glsl */ `varying vec2 vUv; varying vec3 vN, vV; uniform float uT, uA; ${NOISE}
        void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
          float smoke = .55 + .7 * fbm3(vec2(vUv.x * 7., vUv.y * 26. + uT * .5));
          gl_FragColor = vec4(vec3(1.5, .42, .08) * f * smoke * uA * (.10 + .16 * smoothstep(.0, .25, 1. - vUv.y)), 1.); }`,
    }),
  );
  beam.renderOrder = 6;
  beam.frustumCulled = false;
  group.add(beam);
  const spot = new THREE.SpotLight('#ff7a2a', 0, 0, 0.034, 0.75, 0);
  spot.position.copy(EYE).multiplyScalar(0.42);
  group.add(spot, spot.target);

  // ---------------------------------------------------------------- Mount Doom, burning

  const plumeU = { ...air, uBlow: { value: 0 } };
  const plume = new THREE.Mesh(
    new THREE.PlaneGeometry(74, 62).translate(0, 29, 0),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: plumeU,
      vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: /* glsl */ `
        varying vec2 vUv; varying vec3 vW; uniform float uBlow; ${NOISE} ${AIR}
        void main(){
          float y = vUv.y; float bend = .34 * y * y;
          float x = (vUv.x - .5 - bend * .8) ;
          float wide = .030 + .26 * pow(y, .72) + uBlow * .16 * smoothstep(0., .4, y);
          vec2 p = vec2(x * 5., y * 3.4 - uT * (.085 + .5 * uBlow));
          float w = fbm(p * 1.4); float n = fbm(p * 2.2 + 2.2 * w);
          float dens = smoothstep(wide, wide * .35, abs(x) + (n - .5) * .16) * smoothstep(1., .55, y) * smoothstep(.02, .06, y);
          float glow = exp(-y * (7. - 4.5 * uBlow)) * (.4 + 1.4 * w);
          vec3 c = mix(vec3(.10, .085, .085), vec3(.018, .015, .017), uShadow) * (.4 + 1.2 * n);
          c += vec3(3.4, .75, .09) * glow * (.55 + .7 * uShadow + 3. * uBlow);
          float fount = smoothstep(.055 + .05 * uBlow, .0, abs(vUv.x - .5 - bend * .2 + (n - .5) * .05)) * exp(-(y - .04) * (24. - 19. * uBlow));
          c += vec3(9., 2.6, .4) * fount * (.6 + 2. * uBlow);
          float a = clamp(dens * .93 + fount, 0., 1.);
          c = throughAir(c, vW, cameraPosition, .0035);
          gl_FragColor = vec4(c * a, a);
        }`,
    }),
  );
  plume.position.copy(DOOM_TOP).add(new THREE.Vector3(0, -2.6, 0.5));
  plume.renderOrder = 1;
  group.add(plume);

  // Mist between the crag and the plain.
  const mistGeo = new THREE.PlaneGeometry(190, 150).rotateX(-Math.PI / 2);
  for (const [y, k] of [[-19, 0.65], [-13.5, 0.4]] as const) {
    const m = new THREE.Mesh(
      mistGeo,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { ...air, uK: { value: k } },
        vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: /* glsl */ `varying vec3 vW; uniform float uK; ${NOISE} ${AIR}
          void main(){ vec2 p = vW.xz * .045 + uK * 9.; float w = fbm(p + uT * .008); float n = fbm(p * 1.7 + 1.6 * w + vec2(uT * .013, 0.));
            float edge = smoothstep(74., 40., length(vW.xz * vec2(.8, 1.)));
            vec3 d = normalize(vW - cameraPosition);
            float a = smoothstep(.42, .78, n) * uK * edge * smoothstep(.02, .3, abs(d.y));
            gl_FragColor = vec4(airColour(d) * 1.35 + vec3(.05), a); }`,
      }),
    );
    m.position.y = y;
    m.renderOrder = 0;
    group.add(m);
  }

  // Ash falling. It turns to sparks where the dark is winning.
  const N = 900;
  const start = new Float32Array(N * 3).map((_, i) => (i % 3 === 1 ? Math.random() * 14 - 3 : (Math.random() - 0.5) * 30));
  const flakes = new THREE.BufferGeometry();
  flakes.setAttribute('position', new THREE.BufferAttribute(start, 3));
  flakes.setAttribute('seed', new THREE.BufferAttribute(new Float32Array(N).map(() => Math.random()), 1));
  const px = { value: 1 };
  const ash = new THREE.Points(
    flakes,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { ...air, uPx: px },
      vertexShader: /* glsl */ `attribute float seed; varying float vS, vA; uniform float uT, uPx, uShadow;
        void main(){ vS = seed; vec3 p = position; float t = uT * (.18 + .3 * seed);
          p.y = mod(p.y + 3. + t * (seed > .5 ? 1. : -1.), 14.) - 3.;
          p.x = mod(p.x + 15. + uT * .35 + sin(uT * .6 + seed * 40.) * .8, 30.) - 15.; p.z += cos(uT * .5 + seed * 70.) * .7;
          vec4 m = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m;
          vA = smoothstep(.6, 3., -m.z) * (.15 + .85 * uShadow);
          gl_PointSize = min(uPx * (.018 + .03 * seed) / -m.z, uPx * .012); }`,
      fragmentShader: `varying float vS, vA; uniform float uT; void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .1, d) * vA;
        vec3 c = vS > .5 ? vec3(2.4, .7, .12) * (.4 + .6 * sin(uT * 6. + vS * 90.)) : vec3(.16, .15, .15); gl_FragColor = vec4(max(c, 0.) * a, 1.); }`,
    }),
  );
  ash.frustumCulled = false;
  group.add(ash);

  // ---------------------------------------------------------------- moving it

  const look = new THREE.Vector3(0, 0, 6);
  const seek = new THREE.Vector3(0, 0, 6);
  let lit = 0, wantLit = 0, resting = true, falling = 0;
  let tall = TOWER_TALL, wantTall = TOWER_TALL;
  const eyeY = () => TOWER.y + 1.004 * tall;
  const from = EYE.clone();
  const v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);

  return {
    group,
    sky,
    /** Point the Eye at a place on the board, or let it wander. */
    stare(at: THREE.Vector3 | null) {
      resting = !at;
      wantLit = at ? 1 : 0;
      if (at) seek.copy(at);
    },
    rage: eyeU.uRage,
    open: eyeU.uOpen,
    glare: eyeU.uGlare,
    blow: plumeU.uBlow,
    /** 0 standing, 1 gone. */
    fall(t: number) {
      falling = t;
      darkStone.uniforms.uFall.value = t;
      darkStone.uniforms.uGlow.value = Math.max(0, 1 - t * 4);
      eyeU.uOpen.value = Math.max(0, 1 - t * 3);
      eye.visible = t < 0.34;
      tower.visible = t < 0.995;
      eye.position.y = eyeY() - t * 12;
    },
    /** How high Barad-dur stands. Changed while nobody is looking at it. */
    tower(h: number) {
      wantTall = h;
    },
    step(dt: number, t: number, camera: THREE.Camera, height: number) {
      px.value = height;
      if (Math.abs(tall - wantTall) > 0.01 && !falling) {
        tall += (wantTall - tall) * (1 - Math.exp(-dt * 3));
        tower.scale.setScalar(tall);
        eye.position.y = eyeY();
        eye.scale.setScalar(EYE_SIZE * lerp(1, 1.5, clamp((tall - TOWER_PLAY) / (TOWER_TALL - TOWER_PLAY), 0, 1)));
      }
      from.set(EYE.x, eyeY(), EYE.z);
      if (resting) seek.set(Math.sin(t * 0.23) * 14 + Math.sin(t * 0.61) * 5, 0, 5 + Math.sin(t * 0.17) * 9);
      look.lerp(seek, 1 - Math.exp(-dt * (resting ? 1.2 : 4.5)));
      lit += ((falling ? 0 : wantLit) - lit) * (1 - Math.exp(-dt * 3));
      eye.quaternion.copy((camera as THREE.PerspectiveCamera).quaternion);
      // The pupil goes to whichever side of you it is looking.
      v.copy(look).sub(from).normalize();
      const toMe = camera.position.clone().sub(from).normalize();
      eyeU.uLook.value.set(clamp((v.x - toMe.x) * 5, -1, 1), clamp((v.y - toMe.y) * 5, -1, 1));
      beam.visible = lit > 0.01;
      beamU.uA.value = lit;
      v.copy(look).sub(from);
      beam.position.copy(from);
      beam.quaternion.setFromUnitVectors(up, v.clone().normalize());
      beam.scale.set(1, v.length() + 0.6, 1);
      spot.target.position.copy(look);
      spot.intensity = lit * 6.5;
    },
  };
}
