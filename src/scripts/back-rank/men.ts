// The chessmen: unpacks men.bin (see scripts/back-rank/build.py) and dresses them.
import * as THREE from 'three';
import { NOISE } from './glsl';

export type Code = 'P' | 'N' | 'B' | 'R' | 'Q' | 'K' | 'p' | 'n' | 'b' | 'r' | 'e' | 'q' | 'k';
interface Head { points: number; tris: number; lo: number[]; hi: number[]; size: number }

export async function loadMen(url: string, progress: (f: number) => void) {
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`men.bin: ${res.status}`);
  const total = +(res.headers.get('content-length') ?? 0);
  const parts: Uint8Array[] = [];
  let got = 0;
  for (const reader = res.body.getReader(); ;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    got += value.length;
    if (total) progress(Math.min(1, got / total));
  }
  const raw = new Uint8Array(got);
  let at = 0;
  for (const p of parts) {
    raw.set(p, at);
    at += p.length;
  }
  const buf = raw.buffer;
  const size = new DataView(buf).getUint32(0, true);
  const heads: Record<string, Head> = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + size)));
  at = 4 + size;
  const out = {} as Record<Code, THREE.BufferGeometry>;
  for (const [code, h] of Object.entries(heads)) {
    const n = h.points;
    const q = new Uint16Array(buf, at, n * 3);
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) pos[i] = h.lo[i % 3] + (q[i] / 65535) * (h.hi[i % 3] - h.lo[i % 3]);
    // Three bytes a point is an awkward stride for a graphics card, so pad to four.
    const pad = (src: Int8Array | Uint8Array, dst: Int8Array | Uint8Array) => {
      for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) dst[i * 4 + k] = src[i * 3 + k];
      return dst;
    };
    const nor = pad(new Int8Array(buf, at + n * 6, n * 3), new Int8Array(n * 4));
    const shade = pad(new Uint8Array(buf, at + n * 9, n * 3), new Uint8Array(n * 4));
    let t = at + n * 12;
    t += t % 2;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true));
    g.setAttribute('shade', new THREE.BufferAttribute(shade, 4, true));
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf.slice(t, t + h.tris * 6)), 1));
    g.computeBoundingBox();
    g.computeBoundingSphere();
    out[code as Code] = g;
    at += h.size;
  }
  return out;
}

export interface Skin {
  uGone: { value: number }; // 0 whole, 1 dissolved
  uRing: { value: number }; // how much of the Ring shows on whoever has it
  uSeen: { value: number }; // hover, choice
}

/** Stone, with the wear and the dirt where they should be, that can come apart. */
export function dress(code: Code, shared: { uT: { value: number }; uShadow: { value: number } }, tint?: string) {
  const dark = code === code.toLowerCase();
  const skin: Skin = { uGone: { value: 0 }, uRing: { value: 0 }, uSeen: { value: 0 } };
  const m = new THREE.MeshStandardMaterial({
    color: tint ?? (dark ? '#35333b' : '#cdc1aa'),
    roughness: dark ? 0.4 : 0.46,
    metalness: dark ? 0.35 : 0.04,
    envMapIntensity: dark ? 1.25 : 0.75,
  });
  const glow = code === 'Q' ? 'vec3(1.5, 2.0, 2.6)' : 'vec3(3.4, 1.05, .16)';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, skin, shared);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec4 shade; varying vec3 vShade; varying vec3 vAt; varying vec3 vN0;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vShade = shade.xyz; vAt = position; vN0 = normal;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vShade; varying vec3 vAt; varying vec3 vN0;
        uniform float uGone, uRing, uSeen, uT, uShadow;
        ${NOISE}
        float grain(vec3 p, float f){
          vec3 w = abs(vN0) + .001; w /= w.x + w.y + w.z;
          return noise(p.yz * f) * w.x + noise(p.xz * f + 3.) * w.y + noise(p.xy * f + 7.) * w.z;
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float open_ = vShade.x, edge = vShade.y;
        float g1 = grain(vAt, 9.), g2 = grain(vAt, 60.), g3 = grain(vAt, 190.);
        float eat = 0.;
        if (uGone > 0.) {
          float n = g1 * .55 + grain(vAt, 24.) * .3 + (1. - vAt.y * .55) * .25;
          eat = n - uGone * 1.25;
          if (eat < 0.) discard;
        }
        ${dark
          ? `diffuseColor.rgb *= .72 + .5 * g1;
             diffuseColor.rgb = mix(diffuseColor.rgb * .32, diffuseColor.rgb, smoothstep(.1, .85, open_));
             diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.47, .40, .35), smoothstep(.2, .8, edge) * .85);`
          : `float vein = smoothstep(.08, .0, abs(grain(vAt + g1 * .12, 5.) - .5));
             diffuseColor.rgb *= .9 + .16 * g1 - .1 * vein;
             vec3 dirt = diffuseColor.rgb * vec3(.40, .29, .20);
             diffuseColor.rgb = mix(dirt, diffuseColor.rgb, smoothstep(.12, .78, open_));
             diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .765, .69), smoothstep(.2, .9, edge) * .6);`}
        `)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + (g2 - .5) * .22 + (g3 - .5) * .12 - edge * .12, .16, 1.);`)
      .replace('#include <aomap_fragment>', `
        reflectedLight.indirectDiffuse *= mix(.25, 1., open_);
        reflectedLight.indirectSpecular *= mix(.1, 1., open_ * open_);
        reflectedLight.directDiffuse *= mix(.55, 1., open_);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float flick = .82 + .18 * noise(vec2(uT * 5., vAt.x * 9.));
        totalEmissiveRadiance += vShade.z * ${glow} * flick;
        ${dark
          ? `float ember = smoothstep(.55, .1, open_) * smoothstep(.45, .7, grain(vAt + vec3(0., -uT * .02, 0.), 12.)) * smoothstep(.75, .05, vAt.y);
             totalEmissiveRadiance += ember * vec3(1.6, .34, .04) * (.06 + .45 * uShadow) * flick;`
          : ''}
        float rim = pow(1. - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.), 2.6);
        totalEmissiveRadiance += rim * ${dark ? 'vec3(.60, .24, .13) * (.22 + .26 * uShadow)' : 'vec3(.32, .30, .26) * .16'};
        totalEmissiveRadiance += uSeen * (rim * 1.1 + .05) * ${dark ? 'vec3(1.2, .4, .1)' : 'vec3(1., .82, .5)'};
        float band = smoothstep(.14, .0, abs(fract(vAt.y * .8 - uT * .16) - .5) );
        totalEmissiveRadiance += uRing * vec3(1.6, .82, .18) * (rim * .55 + band * .16 + smoothstep(.12, .03, vAt.y) * .8);
        if (uGone > 0.) totalEmissiveRadiance += smoothstep(.085, .0, eat) * ${dark ? 'vec3(5., 1.5, .2)' : 'vec3(2.6, 2.5, 2.1)'};`);
  };
  m.customProgramCacheKey = () => code;
  // The shadow has to come apart with the man that casts it.
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depth.onBeforeCompile = (s) => {
    s.uniforms.uGone = skin.uGone;
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform float uGone; void main() { if (uGone > .55) discard;');
  };
  depth.customProgramCacheKey = () => 'men-depth';
  return { material: m, depth, skin };
}
