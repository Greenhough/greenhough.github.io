import * as THREE from 'three';

/**
 * Procedural wood.
 *
 * Painted on a canvas rather than downloaded, for the same reason the Covers
 * are: it costs nothing to ship and it is tunable in code. A photographed oak
 * texture would be a megabyte on its own, and docs/adr/0002 gives the whole
 * page 1.5MB.
 *
 * Two maps come out of one pass: the colour, and a roughness map derived from
 * the same grain field so the pores catch light differently from the flat of
 * the board. That difference is most of what reads as "wood" rather than
 * "brown".
 */

/**
 * Deterministic hash noise, so the grain is the same on every load.
 *
 * Integer mixing rather than the usual sin-based hash. This is called roughly
 * a million times per board, and the trig version blocked the main thread long
 * enough to hold up the Spines painting behind it.
 */
function hash(x: number, y: number): number {
  let h = (x | 0) * 374761393 + (y | 0) * 668265263;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function smoothNoise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  // smoothstep
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);

  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);

  return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
}

/** Layered noise, used to bend the grain lines so they are not ruled stripes. */
function turbulence(x: number, y: number, octaves: number): number {
  let value = 0;
  let amplitude = 1;
  let scale = 1;
  let total = 0;
  for (let i = 0; i < octaves; i++) {
    value += smoothNoise(x * scale, y * scale) * amplitude;
    total += amplitude;
    amplitude *= 0.5;
    scale *= 2;
  }
  return value / total;
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export interface WoodOptions {
  /** Light and dark ends of the timber, and the colour down in the pores. */
  light: [number, number, number];
  dark: [number, number, number];
  pore: [number, number, number];
  /** How many grain lines across the board. */
  grain?: number;
  /** How much the grain wanders. 0 is ruled stripes. */
  wander?: number;
}

export const OAK: WoodOptions = {
  light: [207, 178, 140],
  dark: [179, 148, 109],
  pore: [146, 115, 80],
  grain: 34,
  wander: 0.95,
};

/** Quiet, close-grained stock for the back panel, which must not compete. */
export const BACKING: WoodOptions = {
  light: [122, 101, 80],
  dark: [108, 88, 69],
  pore: [96, 78, 60],
  grain: 48,
  wander: 0.7,
};

export const WALNUT: WoodOptions = {
  light: [108, 82, 60],
  dark: [84, 61, 43],
  pore: [60, 42, 29],
  grain: 20,
  wander: 1.4,
};

export interface WoodMaps {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

/**
 * Paints the colour and roughness maps. Grain runs along the X axis of the
 * texture, so a board wants its long side mapped to U.
 */
export function makeWood(size: number, opts: WoodOptions): WoodMaps {
  const { light, dark, pore, grain = 12, wander = 8 } = opts;

  const colour = document.createElement('canvas');
  colour.width = size;
  colour.height = size;
  const cctx = colour.getContext('2d')!;
  const cimg = cctx.createImageData(size, size);

  const rough = document.createElement('canvas');
  rough.width = size;
  rough.height = size;
  const rctx = rough.getContext('2d')!;
  const rimg = rctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;

      // Grain lines run across the board, bent by turbulence so they wander
      // the way real growth rings do.
      const bend = turbulence(u * 1.6, v * 7, 2) * wander;
      const rings = Math.sin((v * grain + bend) * Math.PI);
      // Sharpen: real grain is tight dark lines in wider pale timber.
      const g = Math.pow(Math.abs(rings), 0.45);

      // Fine pore speckle along the grain direction.
      const pores = turbulence(u * 150, v * 22, 1);
      const poreMask = pores > 0.70 ? (pores - 0.70) / 0.30 : 0;

      let r = mix(dark[0], light[0], g);
      let gg = mix(dark[1], light[1], g);
      let b = mix(dark[2], light[2], g);

      r = mix(r, pore[0], poreMask * 0.3);
      gg = mix(gg, pore[1], poreMask * 0.3);
      b = mix(b, pore[2], poreMask * 0.3);

      // Broad tonal drift so the board is not uniform end to end.
      const drift = (turbulence(u * 1.2, v * 2.2, 1) - 0.5) * 5;
      r += drift;
      gg += drift;
      b += drift;

      const i = (y * size + x) * 4;
      cimg.data[i] = Math.max(0, Math.min(255, r));
      cimg.data[i + 1] = Math.max(0, Math.min(255, gg));
      cimg.data[i + 2] = Math.max(0, Math.min(255, b));
      cimg.data[i + 3] = 255;

      // Pores sit rougher than the planed surface, and the dark grain a little
      // rougher than the pale timber. This is what makes light move across it.
      const roughness = 0.5 + (1 - g) * 0.12 + poreMask * 0.2;
      const rv = Math.max(0, Math.min(255, roughness * 255));
      rimg.data[i] = rv;
      rimg.data[i + 1] = rv;
      rimg.data[i + 2] = rv;
      rimg.data[i + 3] = 255;
    }
  }

  cctx.putImageData(cimg, 0, 0);
  rctx.putImageData(rimg, 0, 0);

  const map = new THREE.CanvasTexture(colour);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(rough);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;

  return { map, roughnessMap };
}
