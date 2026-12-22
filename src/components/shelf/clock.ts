import * as THREE from 'three';

/**
 * The room's clock, and the one switch that stops it.
 *
 * Everything in the room that moves without being asked reads its time from
 * here: the lamps coming on, the dust, the leaves, the record, the camera's
 * idle drift. `?t=<seconds>` freezes that time, so a still of an exact moment
 * can be taken and taken again: `/?t=0.4` is mid-flicker, `/writing?t=30` is
 * the Desk long after everything has settled. Frozen, the eased things (the
 * camera, a Box sliding out) also jump straight to where they are going,
 * because a still has no time for them to get there in.
 *
 * This is how the room is judged: from stills of the page, in a browser, not
 * from a render of the model. See docs/adr/0006.
 */
const frozenAt = (() => {
  if (typeof window === 'undefined') return null;
  const raw = new URLSearchParams(window.location.search).get('t');
  if (raw === null || raw === '') return null;
  const seconds = Number(raw);
  return Number.isFinite(seconds) ? seconds : null;
})();

const startedAt = typeof performance === 'undefined' ? 0 : performance.now();

export const isFrozen = frozenAt !== null;

/** Seconds since the room loaded, or the frozen time. */
export function roomTime(): number {
  return frozenAt ?? (performance.now() - startedAt) / 1000;
}

/** An easing factor for a frame, or 1 when frozen so things arrive at once. */
export function easeFor(delta: number, stiffness: number): number {
  return isFrozen ? 1 : 1 - Math.pow(stiffness, delta);
}

/**
 * How far on the lamps are, 0 to 1, `t` seconds after the room first drew.
 *
 * They strike like a tube: a flash, nothing, a longer flash, a dip, then a
 * warm-up. It is over inside two seconds and it is the first thing the page
 * does, so the room is doing something before anyone has touched it.
 */
export function lampLevel(t: number): number {
  if (t < 0.3) return 0;
  if (t < 0.36) return 0.5;
  if (t < 0.5) return 0.04;
  if (t < 0.58) return 0.78;
  if (t < 0.68) return 0.22;
  const rise = Math.min(1, (t - 0.68) / 1.1);
  return 0.55 + 0.45 * (1 - Math.pow(1 - rise, 3));
}

let litAt: number | null = null;

/**
 * What the lamps are waiting for.
 *
 * The Books and the Book stack are painted once their covers are in, which can
 * be a moment after the room itself draws. Lit straight away, the room showed
 * bare books and a black patch on the Desk where the stack goes. So each says
 * when it is expected and when it is there, and the lamps strike on a finished
 * room: until then it stands in the dusk, which hides a book turning up. Only
 * for so long, because a room that never lights is worse than a late book.
 */
const expected = new Set<string>();
const LONGEST_WAIT = 1.5;
let askedAt: number | null = null;

export function expectPart(name: string): void {
  expected.add(name);
}
export function partArrived(name: string): void {
  expected.delete(name);
}

/**
 * How far on the lamps are right now. They strike once, when the room is
 * first drawn with everything in it (see expectPart). Frozen time is taken as time
 * since then, so `?t=0.4` is a still of the flicker itself.
 */
export function lampsNow(): number {
  const t = roomTime();
  if (litAt === null) {
    if (isFrozen) litAt = 0;
    else {
      askedAt ??= t;
      if (expected.size > 0 && t - askedAt < LONGEST_WAIT) return 0;
      litAt = t;
    }
  }
  return lampLevel(t - litAt);
}

/** The room with the lamps off: what the dusk alone leaves, cool and dim. */
const LAMPS_OFF = new THREE.Color(0.13, 0.17, 0.27);
const LAMPS_ON = new THREE.Color(1, 1, 1);

/**
 * What every baked surface is multiplied by this frame. One shared colour, so
 * the room, the carcass and the Books at rest all come up together.
 */
export const roomLight = new THREE.Color(1, 1, 1);

export function setLamps(level: number): void {
  roomLight.copy(LAMPS_OFF).lerp(LAMPS_ON, level);
}

/**
 * The desk lamp: the one light in the Room with a switch.
 *
 * Its light on the Room is baked on its own and added to the Room's atlas by
 * this much: see light_layer() in scripts/shelf.py and ShelfModel. It starts
 * off: on, it washes out the top of the Book stack beside it. `?lamp=on`
 * starts it on, so a still of the Room with it is a URL like any other.
 */
const startsOn =
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('lamp') === 'on';
export const deskLamp = { on: startsOn };
/**
 * What pointing at the lamp does to it: off, the bulb warms, and on, it dips.
 * A black lamp cannot brighten to say it is a switch, so its light says so.
 */
const POINTED = { off: 0.3, on: 0.75 };
let deskLevel = deskLamp.on ? 1 : 0;

/**
 * How far on the desk lamp is, as the one uniform every material that takes
 * its light shares: the Room's, and the Book stack's.
 */
export const deskLight = { value: 0 };

/** Move the desk lamp towards where its switch is. Once a frame, by ShelfModel. */
export function stepDeskLamp(delta: number, pointedAt = false): void {
  const target = deskLamp.on ? (pointedAt ? POINTED.on : 1) : pointedAt ? POINTED.off : 0;
  // A filament, not a fade: nearly all the way in a tenth of a second.
  deskLevel += (target - deskLevel) * easeFor(delta, 1e-9);
  deskLight.value = deskLampNow();
}

/** How far on the desk lamp is, 0 to 1: its own switch, and the strike it shares. */
export function deskLampNow(): number {
  return deskLevel * lampsNow();
}

/**
 * The Record player. The record turns only while a song is playing, so the
 * room says what the page is doing: ShelfModel reads this every frame and the
 * island writes it when a record is put on or taken off.
 */
export const turntable = { playing: false };
