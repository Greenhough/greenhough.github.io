// The board is the road: eight ranks, the Shire to Mount Doom, each cut from its
// own country's stone. It is worked out once on the graphics card, into
// textures, and drawn from those.
import * as THREE from 'three';
import { NOISE, NOISE_ONCE } from './glsl';
import { ROAD } from './lore';

/** Half of the slab, in squares: the frame takes the rest. */
export const HALF_X = 5.45, HALF_Z = 4.75;

const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uText;
uniform int uPass;
${NOISE_ONCE}
const vec2 HALF = vec2(${HALF_X.toFixed(2)}, ${HALF_Z.toFixed(2)});

vec3 light[8]; vec3 dark[8];
void stones(){
  light[0] = vec3(.330, .310, .175); dark[0] = vec3(.050, .078, .024); // the Shire
  light[1] = vec3(.320, .235, .140); dark[1] = vec3(.074, .042, .022); // Bree
  light[2] = vec3(.345, .400, .415); dark[2] = vec3(.040, .080, .104); // Rivendell
  light[3] = vec3(.215, .228, .258); dark[3] = vec3(.020, .023, .032); // Moria
  light[4] = vec3(.440, .335, .130); dark[4] = vec3(.108, .064, .014); // Lothlorien
  light[5] = vec3(.205, .235, .165); dark[5] = vec3(.022, .038, .028); // the Dead Marshes
  light[6] = vec3(.200, .180, .222); dark[6] = vec3(.024, .020, .032); // Cirith Ungol
  light[7] = vec3(.205, .158, .145); dark[7] = vec3(.022, .016, .017); // Mount Doom
}
// Height of the stone; also sends back colour, roughness, and how much it burns.
float carve(vec2 p, out vec3 col, out float rough, out float burn){
  stones();
  burn = 0.;
  float base = fbm(p * 5.) ;
  float fine = fbm3(p * 46.);
  float h = base * .012 + fine * .006;
  bool on = abs(p.x) < 4. && abs(p.y) < 4.;
  float ink = texture2D(uText, vec2(p.x / HALF.x, p.y / HALF.y) * .5 + .5).r;
  if (!on) {
    // The frame: old bronze-dark stone, names cut into it and gilded.
    vec2 q = abs(p);
    float inner = max(q.x, q.y) - 4.;
    float outer = min(HALF.x - q.x, HALF.y - q.y);
    col = vec3(.070, .062, .058) * (.6 + .9 * base);
    rough = .52 + .3 * fine;
    float moulding = smoothstep(.0, .035, inner) * smoothstep(.17, .13, inner);
    h += .035 * moulding + .03 * smoothstep(0., .08, outer);
    col = mix(col, vec3(.30, .20, .085), moulding * (.45 + .4 * fine));
    rough = mix(rough, .36, moulding);
    // A knotted cord along the outside edge.
    float along = q.x / HALF.x > q.y / HALF.y ? p.y : p.x;
    float c = outer - .19;
    float w1 = abs(c - .042 * sin(along * 9.4248)) - .014, w2 = abs(c + .042 * sin(along * 9.4248)) - .014;
    float over = step(0., cos(along * 9.4248 * .5));
    float knot = max(smoothstep(.012, -.004, w1) * mix(.7, 1., over), smoothstep(.012, -.004, w2) * mix(1., .7, over));
    if (min(q.x - 4., 1.) > .17 || q.y - 4. > .17) { h += .02 * knot; col = mix(col, vec3(.26, .18, .08), knot * .75); rough = mix(rough, .4, knot); }
    h -= .03 * ink;
    col = mix(col, vec3(.86, .56, .19), ink * .96);
    rough = mix(rough, .3, ink);
    return h;
  }
  vec2 cell = floor(p + 4.);
  vec2 f = fract(p + 4.);
  int r = int(cell.y);
  float isDark = mod(cell.x + cell.y + 1., 2.);
  vec2 e = min(f, 1. - f);
  float chip = (noise(p * 14.) - .5) * .022 + (noise(p * 41.) - .5) * .01;
  float edge = min(e.x, e.y) + chip;
  float tile = smoothstep(.012, .05, edge);
  float lum = hash(cell + 3.) * .16 + .92;
  col = mix(light[r], dark[r], isDark) * lum;
  vec2 turn = hash2(cell + 9.) * 40.;
  vec2 u = p + turn;
  float marble = fbm(u * 1.6 + 2.2 * fbm(u * 2.3));
  col *= .72 + .56 * marble;
  rough = .42 + .25 * fine + .1 * base;
  h += .075 * tile + .01 * marble;

  if (r == 0) { // grass in the joints, clover on top
    float moss = smoothstep(.46, .66, fbm(p * 3.2 + 5.)) * (.35 + .65 * fine) + smoothstep(.10, .02, edge) * .8;
    col = mix(col, vec3(.040, .072, .018) * (.6 + fine), clamp(moss, 0., 1.) * .8);
    vec2 g = p * 9.; vec2 id = floor(g); float s = hash(id + 2.);
    float d = length(fract(g) - .5 - (hash2(id) - .5) * .5);
    float petal = step(.90, s) * smoothstep(.13, .09, d);
    col = mix(col, s > .955 ? vec3(.62, .48, .08) : vec3(.70, .68, .62), petal * step(.3, moss + .25));
    h += moss * .02; rough = mix(rough, .92, clamp(moss, 0., 1.));
  } else if (r == 1) { // cobbles, wet
    vec3 k = cracks(p * vec2(4.6, 5.2) + 3.);
    float stone = smoothstep(.02, .2, k.x);
    h += .05 * stone; col *= (.55 + .55 * stone) * (.8 + .4 * hash(k.yz));
    rough = mix(.16, .5, stone * .8 + fine * .3);
  } else if (r == 2) { // blue-white stone with water running through it
    float w = abs(fbm(u * 1.25 + vec2(0., 1.5 * fbm(u * 1.1))) - .5);
    float stream = smoothstep(.035, .0, w);
    col = mix(col, mix(vec3(.62, .72, .75), vec3(.22, .38, .44), isDark), stream * .7);
    rough = mix(rough * .7, .08, stream); h -= stream * .014;
  } else if (r == 3) { // black dwarf-work, veined with mithril
    float w = abs(fbm(u * 1.9 + 1.7 * fbm(u * 1.4)) - .5);
    float vein = smoothstep(.02, .004, w) * smoothstep(.35, .6, fbm(u * .9 + 4.));
    vec2 d = abs(f - .5); float dia = d.x + d.y;
    float key = smoothstep(.012, .004, abs(dia - .36)) + smoothstep(.010, .003, abs(max(d.x, d.y) - .40));
    h -= .016 * clamp(key, 0., 1.); col *= 1. - .5 * clamp(key, 0., 1.);
    col = mix(col, vec3(.78, .86, .92), vein * .9);
    rough = mix(rough * .75, .12, vein);
  } else if (r == 4) { // fallen mallorn leaves
    for (int i = 0; i < 3; i++) {
      vec2 g = p * (4.2 + float(i) * 1.3) + float(i) * 7.7; vec2 id = floor(g);
      vec2 l = fract(g) - .5 - (hash2(id) - .5) * .35; float a = hash(id + 5.) * 6.283;
      l = mat2(cos(a), -sin(a), sin(a), cos(a)) * l;
      float leaf = length(vec2(l.x * 2.3 / (1.1 - abs(l.y) * 1.6), l.y)) - .3;
      float on_ = step(.52, hash(id + 1.)) * smoothstep(.02, -.02, leaf);
      vec3 lc = mix(vec3(.62, .40, .07), vec3(.40, .18, .03), hash(id + 8.));
      col = mix(col, lc * (.75 + .5 * smoothstep(.0, .05, abs(l.x))), on_ * .85); h += on_ * .016; rough = mix(rough, .5, on_);
    }
  } else if (r == 5) { // standing water, and lights under it
    float pool = smoothstep(.50, .60, fbm(p * 1.7 + 11.));
    float reed = smoothstep(.55, .8, fbm3(p * vec2(30., 7.)));
    col = mix(col * (.7 + .5 * reed), vec3(.012, .026, .022), pool);
    rough = mix(.85, .04, pool); h -= .03 * pool;
    vec2 g = p * 1.9; vec2 id = floor(g); vec2 l = fract(g) - .5 - (hash2(id) - .5) * .5;
    float wisp = step(.62, hash(id + 6.)) * exp(-dot(l, l) * 34.);
    burn = -wisp * pool * .8;
  } else if (r == 6) { // broken stairs, webbed
    float st = fract(p.y * 3. + (noise(p * 3.) - .5) * .25);
    h += .035 * smoothstep(.0, .12, st) * (1. - st); col *= .55 + .7 * st;
    vec2 c = f - vec2(step(.5, hash(cell)), step(.5, hash(cell + 4.)));
    float a = atan(c.y, c.x), L = length(c);
    float web = smoothstep(.018, .0, abs(fract(a * 5.1 + .5) - .5) * L * .9) + smoothstep(.02, .0, abs(fract(L * 8. + .12 * cos(a * 32.)) - .5) * .125 );
    col = mix(col, vec3(.55, .55, .60), clamp(web, 0., 1.) * smoothstep(.72, .2, L) * .5);
  } else { // cooling lava
    vec3 k = cracks(p * 2.7 + .35 * vec2(noise(p * 4.), noise(p * 4. + 9.)));
    vec3 k2 = cracks(p * 6.5 + 2.);
    float hot = smoothstep(.075, .0, k.x) + .5 * smoothstep(.05, .0, k2.x) * smoothstep(.25, .0, k.x);
    float where = smoothstep(.25, .62, fbm(p * 1.3 + 3.));
    h += .03 * smoothstep(.0, .1, k.x) + .01 * smoothstep(0., .1, k2.x);
    burn = hot * (.25 + .95 * where) * tile;
    col *= .7 + .5 * hash(k.yz); rough = .8;
  }
  col = mix(vec3(.016, .014, .013), col, mix(.12, 1., smoothstep(.0, .035, edge)));
  h -= .02 * (1. - tile);
  return h;
}
void main(){
  vec2 p = (vUv * 2. - 1.) * HALF;
  vec3 col; float rough, burn;
  float h = carve(p, col, rough, burn);
  if (uPass == 0) { gl_FragColor = vec4(sqrt(col), 1.); return; }
  vec3 c2; float r2, b2; const float E = .006;
  float hx = carve(p + vec2(E, 0.), c2, r2, b2), hy = carve(p + vec2(0., E), c2, r2, b2);
  vec2 g = vec2(h - hx, h - hy) / E * .55;
  vec3 n = normalize(vec3(g, 1.));
  gl_FragColor = vec4(n.xy * .5 + .5, rough, burn * .5 + .5);
}`;

function names(size: number) {
  const el = document.createElement('canvas');
  el.width = size;
  el.height = Math.round((size * HALF_Z) / HALF_X);
  const c = el.getContext('2d')!;
  const k = size / (HALF_X * 2);
  c.fillStyle = '#000';
  c.fillRect(0, 0, el.width, el.height);
  c.fillStyle = '#fff';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const put = (text: string, x: number, z: number, px: number, turn: number, room = 9) => {
    c.save();
    c.translate((x + HALF_X) * k, (z + HALF_Z) * k);
    c.rotate(turn);
    c.font = `${px * k}px "Rank Uncial"`;
    const wide = c.measureText(text).width / k;
    if (wide > room) c.scale(room / wide, room / wide);
    c.fillText(text, 0, 0);
    c.restore();
  };
  ROAD.forEach((place, r) => {
    const lines = place.length > 9 && place.includes(' ') ? [place.slice(0, place.lastIndexOf(' ')), place.slice(place.lastIndexOf(' ') + 1)] : [place];
    lines.forEach((line, i) => {
      const dy = (i - (lines.length - 1) / 2) * 0.27;
      put(line, -4.69, 3.5 - r + dy, 0.27, 0, 0.96);
      put(line, 4.69, 3.5 - r - dy, 0.27, Math.PI, 0.96);
    });
  });
  for (let f = 0; f < 8; f++) {
    put('abcdefgh'[f], f - 3.5, 4.34, 0.24, 0);
    put('abcdefgh'[f], f - 3.5, -4.34, 0.24, Math.PI);
  }
  const t = new THREE.CanvasTexture(el);
  t.minFilter = THREE.LinearFilter;
  t.generateMipmaps = false;
  return t;
}

export function createBoard(renderer: THREE.WebGLRenderer, size: number, shared: { uT: { value: number }; uShadow: { value: number } }) {
  const text = names(size);
  const quad = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: { uText: { value: text }, uPass: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: FRAG,
      depthTest: false,
    }),
  );
  const stage = new THREE.Scene().add(quad);
  const cam = new THREE.Camera();
  const bake = (pass: number) => {
    const rt = new THREE.WebGLRenderTarget(size, Math.round((size * HALF_Z) / HALF_X), {
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      depthBuffer: false,
    });
    rt.texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    quad.material.uniforms.uPass.value = pass;
    renderer.setRenderTarget(rt);
    renderer.render(stage, cam);
    renderer.setRenderTarget(null);
    return rt.texture;
  };
  const colour = bake(0), relief = bake(1);
  quad.geometry.dispose();
  quad.material.dispose();
  text.dispose();

  const top = new THREE.MeshStandardMaterial({ color: '#fff', roughness: 0.5, metalness: 0.02, envMapIntensity: 0.8 });
  top.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared, { uCol: { value: colour }, uRel: { value: relief } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = uv;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec2 vP; uniform sampler2D uCol, uRel; uniform float uT, uShadow; ${NOISE}`)
      .replace('#include <color_fragment>', 'vec4 rel = texture2D(uRel, vP); vec3 cc = texture2D(uCol, vP).rgb; diffuseColor.rgb = cc * cc;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(rel.b, .05, 1.);')
      .replace('#include <normal_fragment_maps>', `
        vec2 nn = (rel.rg * 2. - 1.); vec3 wn = normalize(vec3(nn.x, sqrt(max(0., 1. - dot(nn, nn))), -nn.y));
        normal = normalize((viewMatrix * vec4(wn, 0.)).xyz);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float burn = rel.a * 2. - 1.; vec2 bp = vP * vec2(11., 9.);
        float breath = .55 + .45 * sin(uT * .9 + noise(bp * 1.3) * 9.) * .6 + .3 * noise(bp * 2. - uT * .3);
        if (burn > .02) totalEmissiveRadiance += mix(vec3(1.3, .10, .01), vec3(3.4, 1.25, .18), clamp(burn, 0., 1.)) * burn * breath * (.45 + .9 * uShadow);
        if (burn < -.02) totalEmissiveRadiance += vec3(.16, .75, .52) * -burn * (.4 + .6 * noise(bp + uT * .5)) * (.35 + .8 * uShadow);`);
  };
  const side = new THREE.MeshStandardMaterial({ color: '#1c1917', roughness: 0.7, envMapIntensity: 0.6 });
  const H = 0.62;
  const slab = new THREE.Group();
  const lid = new THREE.Mesh(new THREE.PlaneGeometry(HALF_X * 2, HALF_Z * 2).rotateX(-Math.PI / 2), top);
  lid.receiveShadow = true;
  const body = new THREE.Mesh(new THREE.BoxGeometry(HALF_X * 2, H, HALF_Z * 2).translate(0, -H / 2 - 0.003, 0), side);
  body.receiveShadow = true;
  const foot = new THREE.Mesh(new THREE.BoxGeometry(HALF_X * 2 + 0.7, 0.34, HALF_Z * 2 + 0.7).translate(0, -H - 0.1, 0), side);
  foot.receiveShadow = body.castShadow = true;
  slab.add(lid, body, foot);
  return slab;
}

// ---------------------------------------------------------------- marks

export const MARK = { none: 0, go: 1, take: 2, last: 3, chosen: 4, check: 5, counsel: 6, cursor: 7 } as const;
export type Mark = (typeof MARK)[keyof typeof MARK];

/** Light on the squares: where you may go, what just moved, who is in check. */
export function createMarks(shared: { uT: { value: number } }) {
  const now = new Float32Array(64 * 4);
  const want = new Float32Array(64);
  const kind = new Uint8Array(64);
  const tex = new THREE.DataTexture(now, 8, 8, THREE.RGBAFormat, THREE.FloatType);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 8).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      uniforms: { ...shared, uM: { value: tex } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: /* glsl */ `
        varying vec2 vUv; uniform sampler2D uM; uniform float uT; ${NOISE}
        void main(){
          vec2 g = vUv * 8.; vec2 id = floor(g); vec2 f = fract(g) - .5;
          vec4 m = texture2D(uM, (id + .5) / 8.);
          float k = floor(m.r + .5), a = m.g; if (a < .004) discard;
          float d = length(f), sq = max(abs(f.x), abs(f.y)); float n = noise(g * 7. + uT * .7);
          vec3 c = vec3(0.);
          float rim = smoothstep(.36, .49, sq) * smoothstep(.5, .485, sq);
          if (k < 1.5) c = vec3(1., .80, .42) * (smoothstep(.13, .10, d) * .85 + smoothstep(.17, .155, d) * smoothstep(.135, .15, d) * .7 + .16 * exp(-d * d * 18.));
          else if (k < 2.5) c = vec3(1.7, .42, .10) * (smoothstep(.455, .43, d) * smoothstep(.375, .40, d) * (.7 + .6 * n) + rim * .35);
          else if (k < 3.5) c = vec3(.85, .62, .30) * (.10 + rim * .55);
          else if (k < 4.5) c = vec3(1., .82, .46) * (.16 + rim * 1.1);
          else if (k < 5.5) c = vec3(2.2, .22, .06) * (.22 + rim + .4 * exp(-d * d * 8.)) * (.65 + .35 * sin(uT * 5.));
          else if (k < 6.5) c = vec3(.45, .85, 1.15) * (.18 + rim * 1.1) * (.8 + .2 * sin(uT * 3.));
          else c = vec3(1., .95, .85) * rim * .8;
          gl_FragColor = vec4(c * a, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  );
  mesh.position.y = 0.012;
  mesh.renderOrder = 2;
  return {
    mesh,
    /** Keyed by file + rank * 8. */
    set(marks: Map<number, Mark>) {
      for (let i = 0; i < 64; i++) {
        const k = marks.get(i) ?? 0;
        want[i] = k ? 1 : 0;
        if (k) {
          if (kind[i] !== k) now[i * 4 + 1] *= 0.3;
          kind[i] = k;
          now[i * 4] = k;
        }
      }
    },
    step(dt: number) {
      const s = 1 - Math.exp(-dt * 14);
      for (let i = 0; i < 64; i++) now[i * 4 + 1] += (want[i] - now[i * 4 + 1]) * s;
      tex.needsUpdate = true;
    },
  };
}
