// Draws the war. The game (game.ts) owns the rules and says what happened; this
// answers with promises that settle when it has finished happening.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { uNoise } from './glsl';
import { createBoard, createMarks, type Mark } from './board';
import { dress, loadMen, type Code, type Skin } from './men';
import type { Sound } from './sound';
import { createToken, type Token } from './tokens';
import { createWorld, DOOM_TOP, EYE, groundAt, TOWER_PLAY, TOWER_TALL } from './world';

export interface Options {
  canvas: HTMLCanvasElement;
  men: string;
  sound: Sound;
  /** Less motion: no drifting, no shaking, short cuts. */
  calm: boolean;
  progress(f: number): void;
  /** Squares are file + rank * 8 out here. */
  onSquare(sq: number): void;
  onHover(sq: number, x: number, y: number): void;
}
export interface Placing { id: number; code: Code; sq: number; tint?: string }
interface Man {
  id: number;
  code: Code;
  sq: number;
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
  skin: Skin;
  token: Token;
  weight: number;
}
type View = 'title' | 'choose' | 'play' | 'west' | 'fire' | 'eye';

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const ease = {
  in: (t: number) => t * t * t,
  out: (t: number) => 1 - (1 - t) ** 3,
  inOut: (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  line: (t: number) => t,
};
const WEIGHT: Record<string, number> = { p: 0.15, n: 0.5, b: 0.4, r: 0.9, e: 0.9, q: 0.7, k: 1 };
export const spotOf = (sq: number, y = 0) => new THREE.Vector3((sq & 7) - 3.5, y, 3.5 - (sq >> 3));

export async function createScene(o: Options) {
  const { canvas, sound } = o;
  const small = Math.min(innerWidth, innerHeight) < 600;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const shapes = await loadMen(o.men, o.progress);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 900);
  const air = { uT: { value: 0 }, uShadow: { value: 0.42 }, uFlash: { value: 0 }, uNoise };
  const world = createWorld(air, { city: shapes.R, dark: shapes.e }, small ? 300 : 400);
  scene.add(world.group);

  // What the stone reflects: the sky it is under, once in the light and once in the dark.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const reflect = () => {
    const s = new THREE.Scene();
    const parent = world.sky.parent!;
    s.add(world.sky);
    const rt = pmrem.fromScene(s, 0.03, 1, 1000);
    parent.add(world.sky);
    return rt.texture;
  };
  air.uShadow.value = 0.38;
  scene.environment = reflect();
  scene.environmentIntensity = 0.9;

  const board = createBoard(renderer, small ? 1536 : 2560, air);
  const marks = createMarks(air);
  scene.add(board, marks.mesh);

  // ---------------------------------------------------------------- light

  const sun = new THREE.DirectionalLight('#ffe0b4', 3);
  sun.position.set(-7.5, 10, 8.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 1536 : 2048, small ? 1536 : 2048);
  Object.assign(sun.shadow.camera, { left: -6.8, right: 6.8, top: 6.8, bottom: -6.8, near: 2, far: 28 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.018;
  sun.shadow.radius = 3;
  const hemi = new THREE.HemisphereLight('#9fb4d6', '#4b2a18', 1);
  const furnace = new THREE.DirectionalLight('#ff7038', 1); // Mordor, from behind his men
  furnace.position.set(-5, 3.4, -10);
  const lamp = new THREE.DirectionalLight('#e9ecff', 0); // on their faces, when you are looking at their faces
  lamp.position.set(3.5, 4, -8);
  scene.add(sun, hemi, furnace, lamp);
  const flash = new THREE.PointLight('#ffb060', 0, 9, 1.8);
  scene.add(flash);

  // ---------------------------------------------------------------- moving things

  const running = new Set<(now: number) => boolean>();
  let clock = 0; // stops while the tab is hidden, so nothing finishes unseen
  let pace = 1;
  function tween(ms: number, step: (t: number) => void, curve = ease.inOut, delay = 0) {
    return new Promise<void>((done) => {
      const start = clock + delay;
      running.add((now) => {
        if (now < start) return true;
        const t = clamp((now - start) / Math.max(1, ms), 0, 1);
        step(curve(t));
        if (t < 1) return true;
        done();
        return false;
      });
    });
  }
  const after = (ms: number) => tween(1, () => {}, ease.line, ms);

  // Whatever a man leaves behind him.
  const MAX = 3600;
  const pPos = new Float32Array(MAX * 3), pVel = new Float32Array(MAX * 3), pInfo = new Float32Array(MAX * 4);
  pInfo.fill(-99);
  const dust = new THREE.BufferGeometry();
  dust.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  dust.setAttribute('vel', new THREE.BufferAttribute(pVel, 3));
  dust.setAttribute('info', new THREE.BufferAttribute(pInfo, 4)); // born, life, size, kind
  const uPx = { value: 1 };
  const sparks = new THREE.Points(
    dust,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { ...air, uPx },
      vertexShader: /* glsl */ `attribute vec3 vel; attribute vec4 info; varying float vL, vK; uniform float uT, uPx;
        void main(){ float t = (uT - info.x) / info.y; vL = t; vK = info.w; float s = max(uT - info.x, 0.);
          vec3 p = position + vel * (1. - exp(-s * 1.5)) / 1.5 + vec3(.32, .10, -.16) * s * s * (info.w < 1.5 ? 1. : .3);
          p.x += sin(s * 3. + info.z * 900.) * .05 * s; p.y += sin(s * 2.3 + info.z * 500.) * .03 * s;
          vec4 m = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m;
          gl_PointSize = t < 0. || t > 1. ? 0. : uPx * info.z * (1. - t * .6) / -m.z; }`,
      fragmentShader: /* glsl */ `varying float vL, vK; void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .15, d) * smoothstep(1., .6, vL);
          vec3 hot = vK < .5 ? vec3(5., 1.5, .2) : vK < 1.5 ? vec3(2.4, 2.3, 1.9) : vec3(4., 2.2, .5);
          vec3 cold = vK < .5 ? vec3(.035, .03, .032) : vK < 1.5 ? vec3(.62, .58, .50) : vec3(1.2, .5, .1);
          float h = smoothstep(.42, .0, vL); vec3 c = mix(cold, hot, h);
          gl_FragColor = vec4(c * a, a * (vK < .5 ? 1. - h * .8 : vK < 1.5 ? .5 : 0.)); }`,
    }),
  );
  sparks.frustumCulled = false;
  sparks.renderOrder = 7;
  scene.add(sparks);
  let nextSpark = 0;
  const spark = (p: THREE.Vector3, v: THREE.Vector3, life: number, size: number, kind: number, delay = 0) => {
    const i = nextSpark;
    nextSpark = (nextSpark + 1) % MAX;
    p.toArray(pPos, i * 3);
    v.toArray(pVel, i * 3);
    pInfo.set([air.uT.value + delay, life, size, kind], i * 4);
  };
  const flushSparks = () => {
    for (const k of ['position', 'vel', 'info']) dust.attributes[k].needsUpdate = true;
  };
  const rnd = (a = 1) => (Math.random() * 2 - 1) * a;

  // ---------------------------------------------------------------- the men

  const men = new Map<number, Man>();
  const facing = (code: Code, sq: number) => {
    const f = (sq & 7) - 3.5;
    if (code === code.toUpperCase()) {
      // Turned a little to you, so you can see who they are.
      if (code === 'N') return Math.PI + (f < 0 ? -0.62 : 0.62);
      return Math.PI + (f < 0 ? -0.5 : 0.5);
    }
    if (code === 'n') return f < 0 ? 0.6 : -0.6;
    return -f * 0.045;
  };
  function muster(p: Placing): Man {
    const { material, depth, skin } = dress(p.code, air, p.tint);
    const mesh = new THREE.Mesh(shapes[p.code], material);
    mesh.customDepthMaterial = depth;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.position.copy(spotOf(p.sq));
    mesh.rotation.y = facing(p.code, p.sq);
    const token = createToken(p.code);
    scene.add(mesh, token.group);
    const man: Man = { id: p.id, code: p.code, sq: p.sq, mesh, skin, token, weight: WEIGHT[p.code.toLowerCase()] };
    men.set(p.id, man);
    return man;
  }
  function dismiss(m: Man) {
    scene.remove(m.mesh, m.token.group);
    m.token.dispose();
    m.mesh.material.dispose();
    m.mesh.customDepthMaterial?.dispose();
    men.delete(m.id);
  }
  const on = (sq: number) => [...men.values()].find((m) => m.sq === sq);

  /** Come apart, and blow away toward the east. */
  function crumble(m: Man, ms = 1500, share = 420) {
    m.sq = -1;
    const dark = m.code === m.code.toLowerCase();
    const pos = m.mesh.geometry.attributes.position;
    const p = new THREE.Vector3(), v = new THREE.Vector3();
    m.mesh.updateMatrixWorld();
    for (let i = 0; i < share; i++) {
      p.fromBufferAttribute(pos, Math.floor(Math.random() * pos.count));
      const high = clamp(p.y / 1.3, 0, 1);
      m.mesh.localToWorld(p);
      v.set(rnd(0.5), 0.35 + Math.random() * 0.9, rnd(0.5) - 0.25);
      spark(p, v, 1.1 + Math.random() * 1.9, 0.012 + Math.random() ** 3 * 0.035, dark ? 0 : 1, ((1 - high) * 0.75 + Math.random() * 0.2) * (ms / 1000) * 0.8);
    }
    flushSparks();
    return tween(ms, (t) => (m.skin.uGone.value = t), ease.line).then(() => dismiss(m));
  }
  function form(m: Man, ms = 900) {
    m.skin.uGone.value = 1;
    return tween(ms, (t) => (m.skin.uGone.value = 1 - t), ease.out);
  }

  // The jolt when something lands.
  let shake = 0;
  const thump = (at: THREE.Vector3, weight: number) => {
    shake = Math.max(shake, 0.012 + 0.03 * weight);
    for (let i = 0; i < 16 + 40 * weight; i++) {
      const a = Math.random() * 6.28, s = 0.4 + Math.random() * (0.7 + weight);
      spark(new THREE.Vector3(at.x + Math.cos(a) * 0.28, 0.03, at.z + Math.sin(a) * 0.28), new THREE.Vector3(Math.cos(a) * s, 0.15 + Math.random() * 0.3, Math.sin(a) * s), 0.5 + Math.random() * 0.7, 0.014 + Math.random() * 0.016, 1);
    }
    flushSparks();
  };

  async function travel(m: Man, to: number, { hop = false, strike = false } = {}) {
    const a = m.mesh.position.clone(), b = spotOf(to);
    m.sq = to;
    const far = a.distanceTo(b);
    const turn = facing(m.code, to), was = m.mesh.rotation.y;
    const lift = hop ? 1.55 : 0.22 + m.weight * 0.05;
    const ms = (hop ? 620 : 380 + 105 * far) * pace;
    if (!hop) sound.slide(ms / 1000);
    await tween(ms, (t) => {
      const s = ease.inOut(t);
      m.mesh.position.lerpVectors(a, b, s);
      const arc = hop ? Math.sin(Math.PI * s) : Math.min(1, Math.sin(Math.PI * Math.min(1, t * 1.02)) * 2.2);
      m.mesh.position.y = lift * arc + (strike ? Math.sin(Math.PI * s) * 0.45 : 0) + a.y * (1 - s);
      m.mesh.rotation.y = lerp(was, turn, s);
      m.mesh.rotation.x = (hop ? 0.18 : 0.05) * Math.sin(2 * Math.PI * s) * (m.code === m.code.toUpperCase() ? 1 : -1);
    }, ease.line);
    m.mesh.position.copy(b);
    m.mesh.rotation.set(0, turn, 0);
    sound.land(m.weight);
    thump(b, m.weight + (strike ? 0.4 : 0));
  }

  // ---------------------------------------------------------------- the Ring

  const gold = new THREE.MeshStandardMaterial({ color: '#ffb84a', metalness: 1, roughness: 0.14, envMapIntensity: 2.2, emissive: '#ff7a12', emissiveIntensity: 0.25 });
  const section: THREE.Vector2[] = [];
  for (let i = 0; i <= 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    section.push(new THREE.Vector2(0.142 + 0.016 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** (Math.cos(a) > 0 ? 0.8 : 0.35), 0.042 * Math.sin(a)));
  }
  const band = new THREE.Mesh(new THREE.LatheGeometry(section, 96), gold);
  band.castShadow = true;
  band.visible = false;
  scene.add(band);
  let over: Man | null = null; // whom it is hanging above
  let bearer: Man | null = null;
  let bandScale = 1;

  // ---------------------------------------------------------------- the camera

  // Spherical, round a point on the board, and yours to turn.
  const cam = { yaw: 0, pitch: 0.62, far: 13, aim: new THREE.Vector3(0, 0, 0), fov: 48, shift: 0 };
  const goal = { yaw: 0, pitch: 0.62, far: 13, aim: new THREE.Vector3(), fov: 48, shift: 0 };
  let view: View = 'title';
  let stiff = 2.2;
  let chooseAt = 4;
  let free = false;
  let east = false; // which side you are sitting on
  let swings = 0;
  let above = false; // yours to choose, and it stays chosen until you say otherwise
  const fromAbove = () => above && view === 'play';
  let book = 0; // how much the men have turned into drawings

  function frameFor(v: View): Partial<typeof goal> & { aim: THREE.Vector3 } {
    const tall = camera.aspect < 0.8;
    const wide = clamp((camera.aspect - 0.8) / 0.9, 0, 1);
    switch (v) {
      case 'title':
        return tall
          ? { yaw: -0.24, pitch: 0.05, far: 8, aim: new THREE.Vector3(-1.4, 1.9, 2.4), fov: 58, shift: -0.12 }
          : { yaw: -0.225, pitch: 0.02, far: 8, aim: new THREE.Vector3(-3.85, 1.72, 1.7), fov: 45, shift: -0.02 };
      case 'choose': {
        // Clear of the words: beside them, or on a phone above them.
        const x = tall ? chooseAt - 3.5 : (chooseAt - 3.5) * 0.85 + lerp(0.3, 0.75, wide);
        return { yaw: Math.PI + (tall ? 0.28 : 0.1), pitch: tall ? 0.15 : 0.17, far: tall ? 3.9 : lerp(3.4, 3.9, wide), aim: new THREE.Vector3(x, tall ? 0.6 : 0.62, 2.5), fov: tall ? 46 : lerp(56, 47, wide), shift: tall ? -0.27 : 0.1 };
      }
      case 'play': {
        // Near enough that the first rank just fits across.
        const fov = 50;
        const across = Math.tan((fov * Math.PI) / 360) * camera.aspect;
        const far = clamp(4.75 / across + 3.4, 12.6, 25);
        // High enough to see a pawn over whoever is standing in front of him.
        const pitch = tall ? 0.82 : 0.7;
        if (above) return { yaw: east ? Math.PI : 0, pitch: 1.5, far: far * 0.98, aim: new THREE.Vector3(0, 0, 0), fov, shift: 0 };
        return { yaw: (east ? Math.PI : 0) + (tall ? -0.07 : 0), pitch, far, aim: new THREE.Vector3(0, 0, (tall ? 0.1 : -0.3) * (east ? -1 : 1)), fov, shift: tall ? 0.075 : 0.03 };
      }
      case 'west':
        return { yaw: Math.PI - (tall ? 0.24 : 0.5), pitch: 0.16, far: 9, aim: new THREE.Vector3(0, 1.2, 0), fov: tall ? 58 : 50, shift: 0 };
      case 'fire': {
        const at = bearer?.mesh.position ?? new THREE.Vector3(0, 0, -3.5);
        const yaw = Math.atan2(at.x - DOOM_TOP.x, at.z - DOOM_TOP.z) + 0.12;
        return { yaw, pitch: 0.13, far: tall ? 4.6 : 3.3, aim: new THREE.Vector3(at.x, 0.75, at.z), fov: tall ? 58 : 46, shift: 0 };
      }
      case 'eye':
        return { yaw: Math.atan2(-EYE.x, -EYE.z), pitch: 0.02, far: 24, aim: EYE.clone().add(new THREE.Vector3(0, -0.6, 0)), fov: tall ? 30 : 24, shift: 0 };
    }
  }
  function show(v: View, speed = 2.2) {
    swings++;
    view = v;
    stiff = speed;
    free = v === 'play';
    world.tower(v === 'title' ? TOWER_TALL : TOWER_PLAY);
    Object.assign(goal, frameFor(v));
    // The short way round.
    while (goal.yaw - cam.yaw > Math.PI) cam.yaw += Math.PI * 2;
    while (goal.yaw - cam.yaw < -Math.PI) cam.yaw -= Math.PI * 2;
  }
  /** Round to the other side of the table, and back to the usual height, or to above it. */
  async function swing() {
    if (o.calm) return show('play', 3);
    show('play', 9);
    const mine = swings;
    free = false;
    const a = { ...cam, aim: cam.aim.clone() }, b = { ...goal, aim: goal.aim.clone() };
    // The nearest way, or always the same way when it is half a turn.
    let turn = b.yaw - a.yaw;
    if (turn < -Math.PI + 0.4) turn += Math.PI * 2;
    cam.yaw = a.yaw = b.yaw - turn;
    await tween(1900, (t) => {
      if (mine !== swings) return;
      for (const k of ['yaw', 'pitch', 'far', 'fov', 'shift'] as const) goal[k] = cam[k] = lerp(a[k], b[k], t);
      goal.aim.lerpVectors(a.aim, b.aim, t);
      cam.aim.copy(goal.aim);
    });
    if (mine === swings) free = true;
  }
  const spot = new THREE.Vector3();
  function place(dt: number, t: number) {
    const s = o.calm && stiff < 9 ? 1 : 1 - Math.exp(-dt * stiff);
    for (const k of ['yaw', 'pitch', 'far', 'fov', 'shift'] as const) cam[k] += (goal[k] - cam[k]) * s;
    cam.aim.lerp(goal.aim, s);
    const drift = o.calm ? 0 : view === 'title' ? 1 : view === 'choose' ? 0.3 : view === 'play' ? 0 : 0.6;
    const yaw = cam.yaw + Math.sin(t * 0.11) * 0.09 * drift;
    const pitch = cam.pitch + Math.sin(t * 0.17) * 0.012 * drift;
    spot.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(cam.far);
    camera.position.copy(cam.aim).add(spot);
    if (camera.position.length() < 60) camera.position.y = Math.max(camera.position.y, 0.32, groundAt(camera.position.x, camera.position.z) + 0.5);
    camera.lookAt(cam.aim);
    if (o.calm) shake = 0;
    if (shake > 0.0004) {
      camera.position.x += rnd(shake);
      camera.position.y += rnd(shake);
      shake *= Math.exp(-dt * 7);
    }
    if (camera.fov !== cam.fov) camera.fov = cam.fov;
    camera.updateProjectionMatrix();
    // Slides the picture rather than tilting it, to leave room for the words.
    camera.projectionMatrix.elements[9] += cam.shift * 2;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }

  // ---------------------------------------------------------------- hands

  const ray = new THREE.Raycaster();
  const at = new THREE.Vector2();
  const flat = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hit = new THREE.Vector3();
  const box = new THREE.Box3();
  function under(x: number, y: number) {
    const r = canvas.getBoundingClientRect();
    at.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(at, camera);
    // The shape of him first, then a little slack round it for fingers.
    const shape: number[] = [], near: number[] = [];
    if (book <= 0.5) {
      const all = [...men.values()].filter((m) => m.sq >= 0);
      const sqOf = new Map(all.map((m) => [m.mesh as THREE.Object3D, m.sq]));
      for (const h of ray.intersectObjects([...sqOf.keys()], false)) {
        const sq = sqOf.get(h.object)!;
        if (!shape.includes(sq)) shape.push(sq);
      }
      const boxed: [number, number][] = [];
      for (const m of all) {
        const c = m.mesh.position;
        box.min.set(c.x - 0.25, 0, c.z - 0.25);
        box.max.set(c.x + 0.25, c.y + m.mesh.geometry.boundingBox!.max.y * 0.93, c.z + 0.25);
        const p = ray.ray.intersectBox(box, hit);
        if (p) boxed.push([p.distanceTo(ray.ray.origin), m.sq]);
      }
      near.push(...boxed.sort((a, b) => a[0] - b[0]).map((b) => b[1]));
    }
    let ground = -1;
    if (ray.ray.intersectPlane(flat, hit) && Math.abs(hit.x) < 4 && Math.abs(hit.z) < 4) ground = Math.floor(hit.x + 4) + Math.floor(4 - hit.z) * 8;
    return { shape, near, ground };
  }
  /** Where a click could sensibly mean, given the squares in play. */
  let wanted: Set<number> = new Set();
  const resolve = (x: number, y: number) => {
    const { shape, near, ground } = under(x, y);
    // Whoever cannot be meant does not get in the way of whoever can.
    return [...shape, ground, ...near].find((sq) => wanted.has(sq)) ?? shape[0] ?? near[0] ?? ground;
  };
  const touches = new Map<number, { x: number; y: number }>();
  let moved = 0, pinch = 0;
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved = touches.size > 1 ? 99 : 0;
  });
  canvas.addEventListener('pointermove', (e) => {
    const was = touches.get(e.pointerId);
    if (!was) {
      o.onHover(resolve(e.clientX, e.clientY), e.clientX, e.clientY);
      return;
    }
    const dx = e.clientX - was.x, dy = e.clientY - was.y;
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved += Math.abs(dx) + Math.abs(dy);
    if (!free) return;
    if (touches.size === 2) {
      const [a, b] = [...touches.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) goal.far = clamp((goal.far * pinch) / d, 6, 26);
      pinch = d;
    } else if (moved > 7) {
      o.onHover(-1, 0, 0);
      stiff = 14;
      goal.yaw -= dx * 0.0052;
      goal.pitch = clamp(goal.pitch + dy * 0.0042, 0.1, 1.5);
    }
  });
  const lift = (e: PointerEvent) => {
    if (!touches.delete(e.pointerId)) return;
    pinch = 0;
    if (e.type === 'pointerup' && moved <= 7) o.onSquare(resolve(e.clientX, e.clientY));
  };
  canvas.addEventListener('pointerup', lift);
  canvas.addEventListener('pointercancel', lift);
  canvas.addEventListener('pointerleave', () => o.onHover(-1, 0, 0));
  canvas.addEventListener('wheel', (e) => {
    if (!free) return;
    e.preventDefault();
    stiff = 10;
    goal.far = clamp(goal.far * Math.exp(e.deltaY * 0.0011), 6, 26);
  }, { passive: false });

  // ---------------------------------------------------------------- the picture

  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: devicePixelRatio >= 1.5 ? 2 : 4 });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.62, 1.05);
  // One bad dot would otherwise be smeared over everything.
  const pass = bloom.materialHighPassFilter;
  pass.fragmentShader = pass.fragmentShader.replace('texture2D( tDiffuse, vUv );', 'min( max( texture2D( tDiffuse, vUv ), 0. ), 80. );');
  // Glow is soft, so half as fine will do.
  const setGlow = bloom.setSize.bind(bloom);
  bloom.setSize = (w, h) => setGlow(w / 2, h / 2);
  composer.addPass(bloom);
  const grade = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uT: air.uT, uShadow: air.uShadow, uWhite: { value: 0 }, uBlack: { value: 1 }, uWraith: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: /* glsl */ `
      varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uT, uShadow, uWhite, uBlack, uWraith;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      vec3 film(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
      void main(){
        vec2 q = vUv - .5; vec2 uv = vUv;
        if (uWraith > 0.) uv += uWraith * .012 * vec2(sin(vUv.y * 30. + uT * 4.), cos(vUv.x * 24. + uT * 3.)) * length(q) * 2.;
        vec3 c = texture2D(tDiffuse, uv).rgb;
        if (uWraith > 0.) {
          vec3 s = vec3(0.); for (int i = 1; i <= 6; i++) s += texture2D(tDiffuse, .5 + (uv - .5) * (1. - float(i) * .028 * uWraith)).rgb;
          float l = dot(mix(c, s / 6., .8), vec3(.3, .5, .2));
          c = mix(c, vec3(.70, .80, .92) * pow(l, .8) * 1.5, uWraith * .88);
        }
        c *= 1.06;
        c = film(c * .92);
        c = mix(c, c * c * (3. - 2. * c), .22);
        c *= 1. - .62 * smoothstep(.28, .95, length(q * vec2(.95, 1.05)) * (1.05 + .1 * uShadow));
        c = mix(c, vec3(1., .96, .88), uWhite);
        c *= 1. - uBlack;
        c = pow(c, vec3(1. / 2.2));
        c += (h(gl_FragCoord.xy + floor(fract(uT * .37) * 97.) * 13.) - .5) * .022;
        gl_FragColor = vec4(c, 1.);
      }`,
  });
  composer.addPass(grade);

  let last = 0;
  let coarser = false;
  let ratio = Math.min(devicePixelRatio, small ? 2 : 1.5);
  function size() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(ratio);
    composer.setSize(w, h);
    camera.aspect = w / h;
    uPx.value = (h * ratio) / (2 * Math.tan((camera.fov * Math.PI) / 360));
    const { yaw, pitch, far } = goal;
    Object.assign(goal, frameFor(view));
    if (view === 'play' && touched()) Object.assign(goal, { yaw, pitch, far });
  }
  const touched = () => stiff === 14 || stiff === 10;
  // Changing the size wipes the picture, so draw it again in the same breath.
  new ResizeObserver(() => {
    size();
    if (last) composer.render(0);
  }).observe(canvas);
  size();
  Object.assign(cam, frameFor('title'));
  cam.pitch = 0.3;
  cam.far = 11;
  show('title', 0.5);

  let wantShadow = 0.42;
  let nextFlash = 4;
  let slow = 0, seen = 0;
  function frame(now: number) {
    const raw = last ? now - last : 16;
    last = now;
    const dt = Math.min(raw, 60) / 1000;
    clock += dt * 1000;
    air.uT.value += dt;
    const t = air.uT.value;
    for (const step of running) if (!step(clock)) running.delete(step);

    air.uShadow.value += (wantShadow - air.uShadow.value) * (1 - Math.exp(-dt * 0.8));
    const s = air.uShadow.value;
    sun.intensity = lerp(3.9, 1.5, smoothstep(s, 0, 0.9));
    sun.color.setRGB(1, lerp(0.86, 0.80, s), lerp(0.66, 0.78, s));
    hemi.intensity = lerp(0.8, 0.5, s);
    // Seen from Mordor's side it would only turn everybody pink.
    const facingWest = smoothstep(Math.cos(cam.yaw), -0.4, 0.6);
    furnace.intensity = lerp(0.3, 1.25, s) * lerp(0.08, 1, facingWest);
    lamp.intensity = 1.5 * (1 - facingWest);
    scene.environmentIntensity = lerp(1.0, 0.55, s);

    // Lightning over Mordor.
    nextFlash -= dt;
    if (nextFlash < 0) nextFlash = 3 + Math.random() * 9;
    air.uFlash.value = nextFlash < 0.35 ? Math.max(0, Math.sin(nextFlash * 40)) * s * 1.3 : air.uFlash.value * 0.85;

    if (band.visible) {
      if (over) {
        spot.copy(over.mesh.position);
        spot.y += over.mesh.geometry.boundingBox!.max.y + 0.2 + Math.sin(t * 2) * 0.02;
        band.position.lerp(spot, 1 - Math.exp(-dt * 7));
      }
      band.rotation.set(0.32 + Math.sin(t * 0.9) * 0.12, t * 0.9, 0.1);
      band.scale.setScalar(bandScale);
    }
    for (const m of men.values()) if (m.skin.uSeen.value !== (m.mesh.userData.want ?? 0)) m.skin.uSeen.value += ((m.mesh.userData.want ?? 0) - m.skin.uSeen.value) * (1 - Math.exp(-dt * 12));
    const drawn = fromAbove() && goal.pitch > 1.2 ? 1 : 0;
    book = o.calm ? drawn : clamp(book + Math.sign(drawn - book) * dt * 2.2, 0, 1);
    for (const m of men.values()) {
      const b = smoothstep(book, 0, 1);
      m.mesh.visible = b < 0.99;
      m.mesh.scale.setScalar(Math.max(0.01, 1 - b));
      m.token.group.position.copy(m.mesh.position).setY(0.03 + m.mesh.position.y * 0.5);
      m.token.group.rotation.y = cam.yaw; // the right way up for whoever is looking
      m.token.show(b * (1 - m.skin.uGone.value), m.skin.uRing.value);
    }
    // Close to it, or facing the dawn, there is glare enough already.
    world.glare.value += ((view === 'eye' ? 0.3 : 1) - world.glare.value) * (1 - Math.exp(-dt * 3));
    bloom.strength = lerp(0.17, 0.55, smoothstep(s, 0, 0.35)) * lerp(0.55, 1, world.glare.value);
    marks.step(dt);
    place(dt, t);
    world.step(dt, t, camera, uPx.value);
    if (coarser) size();
    coarser = false;
    composer.render(dt);

    // Too slow for this machine: draw fewer dots rather than fewer frames.
    if (raw < 250 && ++seen > 50) {
      slow += raw > 27 ? 1 : -0.6;
      slow = Math.max(0, slow);
      if (slow > 45 && ratio > 0.8) {
        ratio = Math.max(0.75, ratio * 0.8);
        slow = 0;
        seen = 0;
        coarser = true;
      }
    }
  }
  renderer.compile(scene, camera);
  renderer.setAnimationLoop(frame);

  return {
    /** Everyone to their places. Whoever is not on the list goes. */
    arrange(list: Placing[], quick = false) {
      const keep = new Set(list.map((p) => p.id));
      for (const m of [...men.values()]) if (!keep.has(m.id) || list.find((p) => p.id === m.id)!.code !== m.code) dismiss(m);
      for (const p of list) {
        const m = men.get(p.id);
        if (!m) {
          const n = muster(p);
          if (!quick) form(n, 700);
        } else if (m.sq !== p.sq) {
          m.sq = p.sq;
          const a = m.mesh.position.clone(), b = spotOf(p.sq), turn = facing(m.code, p.sq);
          tween(420, (t) => {
            m.mesh.position.lerpVectors(a, b, t);
            m.mesh.position.y = Math.sin(Math.PI * t) * 0.5;
            m.mesh.rotation.y = turn;
          });
        }
      }
      bearer = null;
    },
    show,
    get view() {
      return view;
    },
    /** Who is sitting where. It takes effect the next time the board is shown. */
    seat(black: boolean) {
      east = black;
    },
    swing,
    /** From above, the way it is in books. Again to come back. */
    overhead() {
      above = !above;
      show('play', 3.5);
      return above;
    },
    /** Which files count when a click could be a man or the square behind him. */
    want(squares: Iterable<number>) {
      wanted = new Set(squares);
    },
    marks: (m: Map<number, Mark>) => marks.set(m),
    seen(sq: number, k = 1) {
      for (const m of men.values()) m.mesh.userData.want = m.sq === sq && sq >= 0 ? k : 0;
    },
    lift(sq: number | null) {
      for (const m of men.values()) {
        const up = m.sq === sq ? 0.16 : 0;
        if (m.sq >= 0 && Math.abs(m.mesh.position.y - up) > 0.01 && (m.mesh.userData.up ?? 0) !== up) {
          m.mesh.userData.up = up;
          const a = m.mesh.position.y;
          tween(160, (t) => {
            if ((m.mesh.userData.up ?? 0) === up) m.mesh.position.y = lerp(a, up, t);
          }, ease.out);
        }
      }
    },
    async move(m: { from: number; to: number; taken: number; code: Code; rook?: [number, number]; becomes?: Placing }) {
      const man = on(m.from);
      if (!man) return;
      man.mesh.userData.up = 0;
      const victim = m.taken >= 0 ? on(m.taken) : undefined;
      const hop = m.code.toLowerCase() === 'n';
      const go = travel(man, m.to, { hop, strike: !!victim && !hop });
      if (victim) {
        victim.sq = -1;
        const far = spotOf(m.from).distanceTo(spotOf(m.to));
        await after(((hop ? 620 : 380 + 105 * far) * 0.68) * pace);
        const dark = victim.code === victim.code.toLowerCase();
        sound.take(dark);
        flash.position.copy(victim.mesh.position).setY(0.8);
        flash.color.set(dark ? '#ff7a28' : '#dfe8ff');
        tween(700, (t) => (flash.intensity = 26 * (1 - t)), ease.out);
        shake = Math.max(shake, 0.05);
        crumble(victim, 1500 * Math.max(pace, 0.6));
      }
      await go;
      if (m.rook) {
        const r = on(m.rook[0]);
        if (r) await travel(r, m.rook[1]);
      }
      if (m.becomes) {
        const { code, tint } = m.becomes;
        crumble(man, 900, 260);
        const next = muster({ ...m.becomes, sq: m.to, code, tint });
        await form(next, 1100);
      }
    },
    /** The Ring hangs over this one while you think about it. */
    offer(sq: number | null) {
      over = sq === null ? null : on(sq) ?? null;
      if (over) {
        chooseAt = sq! & 7;
        if (view === 'choose') show('choose', 3);
        if (!band.visible) {
          band.visible = true;
          band.position.copy(over.mesh.position).setY(2);
          tween(600, (t) => (bandScale = t), ease.out);
        }
      } else band.visible = false;
    },
    async give(sq: number, open: boolean) {
      over = null;
      const m = on(sq)!;
      const a = band.position.clone(), b = m.mesh.position.clone().setY(0.34);
      sound.whisper();
      await tween(900, (t) => {
        band.position.lerpVectors(a, b, t);
        bandScale = 1 - 0.75 * t;
      }, ease.in);
      band.visible = false;
      bandScale = 1;
      flash.position.copy(m.mesh.position).setY(0.5);
      flash.color.set('#ffb040');
      tween(900, (t) => (flash.intensity = 14 * (1 - t)), ease.out);
      bearer = m;
      if (open) tween(700, (t) => (m.skin.uRing.value = t));
    },
    /** Mark somebody as having it, without ceremony (for taking a move back). */
    carries(sq: number, open: boolean) {
      for (const m of men.values()) m.skin.uRing.value = 0;
      bearer = sq >= 0 ? on(sq) ?? null : null;
      if (bearer && open) bearer.skin.uRing.value = 1;
    },
    /** The Ring goes on: the world goes grey and the Eye comes round. */
    async wear(sq: number) {
      const m = on(sq);
      if (!m) return;
      sound.wear();
      world.stare(m.mesh.position);
      const mat = m.mesh.material as THREE.MeshStandardMaterial;
      await tween(900, (t) => {
        grade.uniforms.uWraith.value = t;
        world.rage.value = t;
        m.skin.uRing.value = 1 + t;
        mat.transparent = true;
        mat.opacity = 1 - 0.72 * t;
      });
      await after(700);
      tween(1400, (t) => (grade.uniforms.uWraith.value = 1 - t * 0.82));
    },
    unwear() {
      if (bearer) {
        const mat = bearer.mesh.material as THREE.MeshStandardMaterial;
        const from = mat.opacity;
        tween(600, (t) => (mat.opacity = lerp(from, 1, t))).then(() => (mat.transparent = false));
        bearer.skin.uRing.value = 1;
      }
      const w = grade.uniforms.uWraith.value;
      if (w) {
        tween(800, (t) => {
          grade.uniforms.uWraith.value = w * (1 - t);
          world.rage.value = 1 - t;
        });
      }
    },
    /** The Ring lifts out of whoever had it and goes to the East. */
    async lost(sq: number) {
      band.visible = true;
      over = null;
      const a = spotOf(sq, 0.5);
      bandScale = 1.2;
      sound.menace();
      world.rage.value = 1;
      world.stare(a);
      await tween(2600, (t) => {
        band.position.copy(a).lerp(EYE, ease.in(t));
        band.position.y += Math.sin(Math.PI * Math.min(1, t * 1.4)) * 1.3;
        bandScale = 1.2 + t * 2;
      }, ease.line);
      band.visible = false;
      bandScale = 1;
      shake = 0.12;
      tween(2400, (t) => (world.rage.value = 1 - t));
    },
    stare: (sq: number | null) => world.stare(sq === null ? null : spotOf(sq)),
    shadow(v: number) {
      wantShadow = clamp(v, 0, 1);
      sound.mood(wantShadow);
    },
    hurry: (p: number) => (pace = p),
    curtain: (up: boolean, ms = 1600) => {
      const a = grade.uniforms.uBlack.value;
      return tween(ms, (t) => (grade.uniforms.uBlack.value = lerp(a, up ? 0 : 1, t)));
    },
    /** The Ring goes into the fire, and everything he made with it comes down. */
    async destroy(sq: number) {
      bearer = on(sq) ?? bearer;
      show('fire', 1.7);
      world.stare(null);
      if (bearer) {
        const m = bearer, was = m.mesh.rotation.y;
        const turn = Math.atan2(DOOM_TOP.x - m.mesh.position.x, DOOM_TOP.z - m.mesh.position.z) + Math.PI * 2;
        tween(1200, (t) => (m.mesh.rotation.y = lerp(was, turn, t)));
      }
      await after(1500);
      band.visible = true;
      bandScale = 0.4;
      const a = spotOf(sq, 0.9), b = a.clone().setY(1.15);
      sound.whisper();
      await tween(1300, (t) => {
        band.position.lerpVectors(a, b, t);
        bandScale = 0.4 + t * 0.8;
      });
      if (bearer) tween(800, (t) => bearer && (bearer.skin.uRing.value = 1 - t));
      await after(900);
      const fall = DOOM_TOP.clone().setY(DOOM_TOP.y - 1);
      await tween(2300, (t) => {
        band.position.lerpVectors(b, fall, ease.in(t));
        band.position.y += Math.sin(Math.PI * t) * 9;
        bandScale = 1.2 + 9 * ease.in(t);
      }, ease.line);
      band.visible = false;
      bandScale = 1;
      sound.fire();
      grade.uniforms.uWhite.value = 0.85;
      tween(2200, (t) => (grade.uniforms.uWhite.value = 0.85 * (1 - t)), ease.out);
      tween(700, (t) => (world.blow.value = t), ease.out).then(() => tween(9000, (t) => (world.blow.value = 1 - t * 0.7)));
      shake = 0.2;
      await after(1300);
      await this.collapse(sq);
    },
    /** Barad-dur, and all his men with it, nearest the wound first. */
    async collapse(from: number) {
      const c = spotOf(Math.max(0, from));
      const theirs = [...men.values()].filter((m) => m.code === m.code.toLowerCase());
      for (const m of theirs) after(500 + m.mesh.position.distanceTo(c) * 330).then(() => crumble(m, 1900, Math.min(300, 3000 / theirs.length)));
      show('west', 0.0001);
      Object.assign(goal, { yaw: Math.atan2(-EYE.x, -EYE.z) + 0.05, pitch: 0.2, far: camera.aspect < 0.8 ? 14 : 11.5, aim: new THREE.Vector3(EYE.x * 0.05, 1.7, -2), fov: camera.aspect < 0.8 ? 62 : 44, shift: 0 });
      stiff = 1.4;
      for (let i = 0; i < 8; i++) after(i * 420).then(() => (shake = Math.max(shake, 0.1 - i * 0.01)));
      await tween(5200, (t) => world.fall(t), ease.in, 500);
      wantShadow = 0;
      sound.mood(0);
      show('west', 0.55);
      await after(2600);
    },
    async doom() {
      wantShadow = 1;
      sound.mood(1);
      const king = [...men.values()].find((m) => m.code === 'K');
      if (king) world.stare(king.mesh.position);
      world.rage.value = 1;
      await after(900);
      for (const m of [...men.values()]) if (m.code === m.code.toUpperCase()) after(300 + Math.random() * 2600 + (m === king ? 2600 : 0)).then(() => crumble(m, 2200, 170));
      await after(4200);
      show('eye', 0.75);
      await after(4200);
    },
    /** Put the world back up for another game. */
    restore() {
      world.fall(0);
      world.blow.value = 0;
      world.rage.value = 0;
      world.stare(null);
      world.open.value = 1;
      grade.uniforms.uWraith.value = 0;
      band.visible = false;
      if (bearer) {
        const mat = bearer.mesh.material;
        mat.opacity = 1;
        mat.transparent = false;
      }
      for (const m of men.values()) m.skin.uRing.value = 0;
      over = bearer = null;
    },
    /** For checking it by machine. */
    probe: () => ({ men: [...men.values()].map((m) => [m.code, m.sq]), view, ratio, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, cam: { ...cam, aim: cam.aim.toArray() } }),
    /** What a click there would mean, and where on the screen the middle of a man is. */
    pick: (x: number, y: number) => resolve(x, y),
    heart(sq: number, up = 0.5) {
      const m = on(sq)!;
      const v = m.mesh.position.clone();
      v.y += m.mesh.geometry.boundingBox!.max.y * up;
      v.project(camera);
      return { x: ((v.x + 1) / 2) * canvas.clientWidth, y: ((1 - v.y) / 2) * canvas.clientHeight };
    },
    /** Where a square is on the screen, in CSS pixels. */
    screen(sq: number) {
      const v = spotOf(sq).project(camera);
      return { x: ((v.x + 1) / 2) * canvas.clientWidth, y: ((1 - v.y) / 2) * canvas.clientHeight };
    },
  };
}
export type Stage = Awaited<ReturnType<typeof createScene>>;
