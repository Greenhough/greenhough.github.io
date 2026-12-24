// The men as they are drawn in books, for looking straight down at the board.
import * as THREE from 'three';
import type { Code } from './men';

/** Each on a hundred by hundred square: what is filled, then what is cut back out. */
const SHAPES: Record<string, [fill: string, cut?: string]> = {
  P: ['M50 20a12 12 0 1 0 .01 0zM37 43h26v5H37zM43 48C43 62 34 66 32 77H68C66 66 57 62 57 48zM25 79h50v8H25z'],
  N: ['M34 77C34 62 48 58 50 46 44 50 40 50 36 54 32 58 26 57 24 51 22 45 30 38 33 32 35 26 40 22 45 21L46 12 54 20C69 24 75 40 74 56 73 66 70 72 70 77zM25 79h50v8H25z', 'M41 30a2.6 2.6 0 1 0 .01 0z'],
  B: ['M50 10a5 5 0 1 0 .01 0zM50 21C66 32 69 48 61 58H39C31 48 34 32 50 21zM37 60h26v5H37zM42 65H58L66 77H34zM25 79h50v8H25z', 'M55 29L59 32 50 46 46 43z'],
  R: ['M29 18h10v8h6v-8h10v8h6v-8h10v19H29zM35 39H65L68 77H32zM25 79h50v8H25z'],
  Q: ['M23 28a5 5 0 1 0 .01 0zM41 17a5 5 0 1 0 .01 0zM59 17a5 5 0 1 0 .01 0zM77 28a5 5 0 1 0 .01 0zM24 36L33 63H67L76 36 63 50 59 26 50 47 41 26 37 50zM33 65H67L70 77H30zM25 79h50v8H25z'],
  K: ['M47 9h6v6h6v6h-6v8h-6v-8h-6v-6h6zM50 30C56 30 58 36 57 41 66 32 80 38 76 52 74 60 68 64 66 77H34C32 64 26 60 24 52 20 38 34 32 43 41 42 36 44 30 50 30zM25 79h50v8H25z'],
};
const pictures = new Map<string, THREE.Texture>();
function picture(code: Code) {
  const dark = code === code.toLowerCase();
  const kind = code === 'e' ? 'R' : code.toUpperCase();
  const key = kind + dark;
  const had = pictures.get(key);
  if (had) return had;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d')!;
  const [disc, rim, ink] = dark ? ['#100d12', '#d0642c', '#f3b078'] : ['#efe5cf', '#6d5c43', '#1d1712'];
  x.translate(128, 128);
  x.fillStyle = disc;
  x.beginPath();
  x.arc(0, 0, 118, 0, 7);
  x.fill();
  x.lineWidth = 7;
  x.strokeStyle = rim;
  x.stroke();
  x.scale(1.92, 1.92);
  x.translate(-50, -50);
  x.fillStyle = ink;
  const [fill, cut] = SHAPES[kind];
  x.fill(new Path2D(fill));
  if (cut) {
    x.fillStyle = disc;
    x.fill(new Path2D(cut));
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  pictures.set(key, t);
  return t;
}
const flat = new THREE.PlaneGeometry(0.84, 0.84).rotateX(-Math.PI / 2);
const hoop = new THREE.RingGeometry(0.395, 0.47, 64).rotateX(-Math.PI / 2);

export interface Token { group: THREE.Group; show(a: number, ring: number): void; dispose(): void }
export function createToken(code: Code): Token {
  const group = new THREE.Group();
  const face = new THREE.MeshBasicMaterial({ map: picture(code), transparent: true, depthWrite: false });
  const gold = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 0.95, 0.2), transparent: true, depthWrite: false });
  const a = new THREE.Mesh(flat, face), b = new THREE.Mesh(hoop, gold);
  a.renderOrder = 4;
  b.renderOrder = 5;
  b.position.y = 0.002;
  group.add(a, b);
  group.visible = false;
  return {
    group,
    show(alpha, ring) {
      group.visible = alpha > 0.01;
      face.opacity = alpha;
      gold.opacity = alpha * Math.min(1, ring);
      b.visible = ring > 0.01;
    },
    dispose() {
      face.dispose();
      gold.dispose();
    },
  };
}
