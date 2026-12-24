import * as THREE from 'three';

/** For things drawn once. It works every dot of it out. */
export const NOISE_ONCE = /* glsl */ `
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash2(vec2 p){ return vec2(hash(p), hash(p + 17.31)); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.1; a *= .5; } return s; }
float fbm3(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 3; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.1; a *= .5; } return s * 1.14; }
// Distance to the nearest crack in a broken surface, and which plate it is.
vec3 cracks(vec2 p){
  vec2 n = floor(p), f = fract(p), mr, mg; float md = 8.; vec2 id = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j)); vec2 r = g + hash2(n + g) - f; float d = dot(r, r);
    if (d < md) { md = d; mr = r; mg = g; id = n + g; }
  }
  md = 8.;
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
    vec2 g = mg + vec2(float(i), float(j)); vec2 r = g + hash2(n + g) - f;
    if (dot(mr - r, mr - r) > .00001) md = min(md, dot(.5 * (mr + r), normalize(r - mr)));
  }
  return vec3(md, id);
}`;

/** Everything in the distance fades into the same air. */
export const AIR = /* glsl */ `
uniform float uShadow, uT, uFlash;
vec3 airColour(vec3 dir){
  float east = smoothstep(.35, -1., dir.z);
  vec3 dark = mix(vec3(.022, .028, .042), vec3(.060, .018, .012), east);
  vec3 dusk = mix(vec3(.300, .205, .135), vec3(.088, .062, .066), east);
  vec3 light = mix(vec3(.40, .315, .235), vec3(.21, .22, .26), east);
  vec3 c = mix(light, dusk, smoothstep(.0, .4, uShadow));
  return mix(c, dark, smoothstep(.35, .95, uShadow)) + uFlash * vec3(.10, .09, .12) * east;
}
vec3 throughAir(vec3 col, vec3 at, vec3 eye, float thick){
  vec3 d = at - eye; float dist = length(d); d /= dist;
  float low = exp(-max(at.y + 24., 0.) * .09);
  float f = 1. - exp(-dist * thick * (1. + 1.3 * low));
  return mix(col, airColour(d), clamp(f, 0., 1.));
}`;

/** Roughens a surface by how a height changes across the screen. */
export const BUMP = /* glsl */ `
vec3 bump(vec3 n, vec3 p, float h, float k){
  vec3 a = dFdx(p), b = dFdy(p); vec3 r1 = cross(b, n), r2 = cross(n, a);
  float det = dot(a, r1); vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  return normalize(abs(det) * n - k * g);
}`;

/** For things drawn every frame: the same noise, looked up. Needs uNoise. */
export const NOISE = NOISE_ONCE.replace(/float noise\(vec2 p\)\{[\s\S]*?\n\}/, /* glsl */ `uniform sampler2D uNoise;
float noise(vec2 p){ vec2 i = floor(p), f = p - i; return texture2D(uNoise, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }`);

const SIDE = 256;
// Always the same dots, so it is the same sky every time.
let seed = 1954;
const next = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const dots = new Uint16Array(SIDE * SIDE).map(() => THREE.DataUtils.toHalfFloat(next()));
const table = new THREE.DataTexture(dots, SIDE, SIDE, THREE.RedFormat, THREE.HalfFloatType);
table.wrapS = table.wrapT = THREE.RepeatWrapping;
table.minFilter = table.magFilter = THREE.LinearFilter;
table.needsUpdate = true;
export const uNoise = { value: table as THREE.Texture };
