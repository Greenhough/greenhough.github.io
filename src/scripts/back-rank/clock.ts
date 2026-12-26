// The chess clock. It only runs while somebody could be moving, so nobody pays
// for the board turning round or a man walking across it.

/** Minutes for each side, and seconds back for every move. */
export const CONTROLS: { name: string; times: [number, number][] }[] = [
  { name: 'Bullet', times: [[1, 0], [2, 1]] },
  { name: 'Blitz', times: [[3, 0], [3, 2], [5, 0], [5, 3]] },
  { name: 'Rapid', times: [[10, 0], [10, 5], [15, 10]] },
  { name: 'Classical', times: [[30, 0], [30, 20]] },
];

type Pair = [number, number];
/** 0 is the West and 1 is the East. */
export type Side = 0 | 1;
export interface Kept { base: number; inc: number; left: Pair; stamps: Pair[] }

export class Clock {
  /** Milliseconds. */
  base: number;
  inc: number;
  running: Side | -1 = -1;
  private left: Pair;
  /** What was left after each move, so a move can be taken back with its time. */
  private stamps: Pair[];
  private since = 0;
  private now: () => number;

  constructor(base: number, inc: number, now: () => number = () => performance.now()) {
    this.base = base;
    this.inc = inc;
    this.left = [base, base];
    this.stamps = [[base, base]];
    this.now = now;
  }
  static from(k: Kept, now?: () => number) {
    const c = new Clock(k.base, k.inc, now);
    c.left = [...k.left];
    c.stamps = k.stamps.map((s) => [...s] as Pair);
    return c;
  }
  time(side: Side) {
    return Math.max(0, this.left[side] - (this.running === side ? this.now() - this.since : 0));
  }
  start(side: Side) {
    this.stop();
    this.running = side;
    this.since = this.now();
  }
  stop() {
    if (this.running >= 0) this.left[this.running as Side] = this.time(this.running as Side);
    this.running = -1;
  }
  /** A move is made: the clock stops, and the increment goes on. */
  press(side: Side) {
    this.stop();
    this.left[side] += this.inc;
    this.stamps.push([...this.left]);
  }
  /** Back to how it stood after this many moves. */
  rewind(plies: number) {
    this.running = -1;
    this.stamps.length = Math.min(this.stamps.length, plies + 1);
    this.left = [...this.stamps[this.stamps.length - 1]];
  }
  /** About how long this side can spend on one move. */
  budget(side: Side) {
    return Math.max(100, this.time(side) / 25 + this.inc / 2);
  }
  toJSON(): Kept {
    return { base: this.base, inc: this.inc, left: [this.time(0), this.time(1)], stamps: this.stamps };
  }
}

/** 4:05, and tenths once it is nearly gone. */
export function face(ms: number): string {
  if (ms < 10_000) return `0:0${(Math.floor(ms / 100) / 10).toFixed(1)}`;
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
