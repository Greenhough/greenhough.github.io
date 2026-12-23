import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { SLEEVE, placeSleeve } from './sleeve.ts';

// From build_console() in scripts/shelf.py, measured from the Sleeve's place in the row.
const ROW_FRONT = 0.31 / 2;
const CONSOLE_FRONT = 0.18;
/** Half the gap between the two baked sleeves it stands between, at its narrowest. */
const GAP = 0.0024;
/** From the top of the Sleeve to the underside of the Console's top. */
const HEADROOM = 0.362 - SLEEVE;

const facingCamera = (() => {
  // CONSOLE_VIEW's camera, seen from where the Sleeve is held.
  const o = new THREE.Object3D();
  o.lookAt(-0.32, 0.46, 1.22);
  return o.quaternion.clone();
})();

test('a sleeve never passes through the row or the Console', () => {
  const offset = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const p = new THREE.Vector3();
  for (let held = 0; held <= 1; held += 0.1) {
    for (let out = 0; out <= 1; out += 0.005) {
      placeSleeve(out, held, facingCamera, offset, turn);
      for (let u = -0.5; u <= 0.5; u += 0.05) {
        for (const v of [-0.5, 0.5]) {
          p.set(u * SLEEVE, v * SLEEVE, 0).applyQuaternion(turn).add(offset);
          const at = `out ${out.toFixed(3)}, held ${held.toFixed(1)}`;
          if (p.z < ROW_FRONT) assert.ok(Math.abs(p.x) <= GAP, `through its neighbours at ${at}`);
          if (p.z < CONSOLE_FRONT) assert.ok(p.y <= SLEEVE / 2 + HEADROOM, `through the top at ${at}`);
        }
      }
    }
  }
});

test('at rest it is square in the row, and out it shows its cover', () => {
  const offset = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  placeSleeve(0, 0, facingCamera, offset, turn);
  assert.equal(offset.length(), 0);
  // The cover faces the Shelf, on its left, not away from it.
  assert.ok(new THREE.Vector3(0, 0, 1).applyQuaternion(turn).x < -0.999);
  placeSleeve(1, 1, facingCamera, offset, turn);
  assert.ok(turn.angleTo(facingCamera) < 1e-6);
});
