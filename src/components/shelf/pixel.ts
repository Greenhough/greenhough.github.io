import * as THREE from 'three';

/**
 * The 8-bit look.
 *
 * Three things make it, and none of them is a texture:
 *
 * 1. The scene renders at a fraction of the display size and is scaled back up
 *    with nearest-neighbour, so a pixel is a real, chunky pixel.
 * 2. Shading is stepped rather than smooth, so a surface is two or three flat
 *    bands instead of a gradient.
 * 3. Everything is drawn from one small, fixed palette.
 *
 * Working at low resolution also means the detail that made the realistic
 * version unconvincing (grain, bevels, soft shadows) is detail the format
 * cannot show anyway, which is rather the point.
 */

/** How many display pixels to one rendered pixel. Higher is chunkier. */
export const PIXEL_SCALE = 3.2;

/**
 * Sixteen colours, NES-ish discipline. Warm, because a shelf of board games is
 * warm, and tied to the site's cream and green so the page still coheres.
 */
export const PALETTE = {
  paper: '#fbfaf7',
  bone: '#ece2d0',
  sand: '#d8bd92',
  oak: '#c08f54',
  timber: '#9a6a39',
  walnut: '#6d4726',
  bark: '#452d19',
  ink: '#14110c',
  soot: '#3d3a33',
  stone: '#6a6453',
  ash: '#9a9384',
  green: '#1e7a4d',
  mint: '#3aa86d',
  moss: '#105434',
  rust: '#c4452f',
  sky: '#4a6fb0',
} as const;

export type PaletteName = keyof typeof PALETTE;

/**
 * A ramp for MeshToonMaterial: light falls in this many flat steps instead of
 * a smooth gradient. Nearest filtering is what keeps the steps hard.
 */
export function makeToonGradient(steps = 3): THREE.DataTexture {
  const data = new Uint8Array(steps * 4);
  for (let i = 0; i < steps; i++) {
    // Bias the ramp dark so the lit band reads as a highlight rather than
    // washing the whole face out.
    const v = Math.round(255 * Math.pow((i + 1) / steps, 1.35));
    data[i * 4] = v;
    data[i * 4 + 1] = v;
    data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  const texture = new THREE.DataTexture(data, steps, 1, THREE.RGBAFormat);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Hard-edged sampling for anything painted on a canvas. Smoothing a texture is
 * exactly what stops it reading as pixel art.
 */
export function pixelate(texture: THREE.Texture): THREE.Texture {
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  return texture;
}

/** Snap a canvas's pixels to the palette. */
export function quantizeCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const entries = Object.values(PALETTE).map((hex) => {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as [number, number, number];
  });

  for (let i = 0; i < img.data.length; i += 4) {
    if (img.data[i + 3] < 8) continue;
    const r = img.data[i];
    const g = img.data[i + 1];
    const b = img.data[i + 2];

    let best = 0;
    let bestDistance = Infinity;
    for (let c = 0; c < entries.length; c++) {
      const [pr, pg, pb] = entries[c];
      // Weighted to how the eye actually values each channel.
      const d = 2 * (r - pr) ** 2 + 4 * (g - pg) ** 2 + 3 * (b - pb) ** 2;
      if (d < bestDistance) {
        bestDistance = d;
        best = c;
      }
    }
    img.data[i] = entries[best][0];
    img.data[i + 1] = entries[best][1];
    img.data[i + 2] = entries[best][2];
  }
  ctx.putImageData(img, 0, 0);
}
