import * as THREE from 'three';

/**
 * How a Sleeve comes out of the row: straight out through its own gap, and
 * only then round to show its cover.
 *
 * It has to be one path and not a blend of two poses. Turning while it is
 * still between its neighbours swings its edges through them. So everything
 * here follows from how far out it is, and going back is the same path the
 * other way. sleeve.test.ts walks the whole of it.
 *
 * Offsets are from the Sleeve's place in the row.
 */

/** A sleeve is twelve inches and a bit. */
export const SLEEVE = 0.31;
/** Seconds from the row to facing the Room, or back. */
export const TAKE = 0.8;

/** Far enough out that its back edge is past the front of the row, and of the Console. */
const CLEAR_Z = 0.345;
/** Pointed at from across the Room: just in front of the row, turned most of the way. */
const PEEK = new THREE.Vector3(0, 0.03, 0.3);
/** At the Console: held up in front of the row. */
const HELD = new THREE.Vector3(0, 0.075, 0.32);

/** Edge on, with the cover towards the Shelf, which is where it is seen from. */
const IN_ROW = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0));
const PEEK_TURN = IN_ROW.clone().slerp(new THREE.Quaternion(), 0.62);

/** The slide takes this much of the path. */
const SLIDE_ENDS = 0.65;
/** The turn starts here: the back edge has just left the row, and the slide is still finishing. */
const TURN_STARTS = 0.54;

const end = new THREE.Vector3();
const endTurn = new THREE.Quaternion();

/**
 * Where the Sleeve is, `out` of the way along its path (0 to 1). `held` is how
 * far it is from the peek (0) to being held up at the Console (1), where it
 * faces `facing`.
 */
export function placeSleeve(
  out: number,
  held: number,
  facing: THREE.Quaternion,
  offset: THREE.Vector3,
  turn: THREE.Quaternion
): void {
  const turned = THREE.MathUtils.smoothstep(out, TURN_STARTS, 1);
  end.lerpVectors(PEEK, HELD, held);
  endTurn.slerpQuaternions(PEEK_TURN, facing, held);
  offset.set(0, 0, CLEAR_Z * THREE.MathUtils.smoothstep(out, 0, SLIDE_ENDS)).lerp(end, turned);
  turn.slerpQuaternions(IN_ROW, endTurn, turned);
}
