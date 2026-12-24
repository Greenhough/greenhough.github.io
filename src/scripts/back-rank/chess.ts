// The rules of chess, and somebody to play against. No dependencies.
//
// The board is 0x88: a square is rank * 16 + file, and `sq & 0x88` is true for
// anything off the edge. White's pieces are 1 to 6, Black's are 9 to 14.
//
// One rule is not in the books. A white pawn may be carrying the Ring. The
// rules here do not care: the game does that (see game.ts). The search only
// cares once Sauron has seen who has it, which is what `bearer` is for.

export const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
export const WHITE = 0, BLACK = 8;
export type Side = typeof WHITE | typeof BLACK;

/** from | to << 7 | promotion << 14 | flags << 17 */
export type Move = number;
const CAPTURE = 1, DOUBLE = 2, EP = 4, CASTLE = 8;

export const from = (m: Move) => m & 127;
export const to = (m: Move) => (m >> 7) & 127;
export const promo = (m: Move) => (m >> 14) & 7;
export const isCapture = (m: Move) => !!((m >> 17) & CAPTURE);
export const isEp = (m: Move) => !!((m >> 17) & EP);
export const isCastle = (m: Move) => !!((m >> 17) & CASTLE);

export const file = (s: number) => s & 7;
export const rank = (s: number) => s >> 4;
export const square = (f: number, r: number) => r * 16 + f;
export const name = (s: number) => 'abcdefgh'[s & 7] + ((s >> 4) + 1);
export const parse = (n: string) => square(n.charCodeAt(0) - 97, +n[1] - 1);
export const kind = (p: number) => p & 7;
export const sideOf = (p: number): Side => (p & 8) as Side;

const LETTERS = ' PNBRQK  pnbrqk';
export const letter = (p: number) => LETTERS[p];

const KNIGHT = [31, 33, 14, 18, -31, -33, -14, -18];
const KING = [1, -1, 16, -16, 15, 17, -15, -17];
const DIAG = [15, 17, -15, -17];
const LINE = [1, -1, 16, -16];

export const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

// ---------------------------------------------------------------- hashing

// Two 32-bit halves: one finds the row in the table, the other checks it.
let seed = 0x2f6e2b1;
const rand32 = () => {
  seed ^= seed << 13;
  seed ^= seed >>> 17;
  seed ^= seed << 5;
  return seed | 0;
};
const Z1 = new Int32Array(16 * 128).map(rand32);
const Z2 = new Int32Array(16 * 128).map(rand32);
const ZC1 = new Int32Array(16).map(rand32), ZC2 = new Int32Array(16).map(rand32);
const ZE1 = new Int32Array(128).map(rand32), ZE2 = new Int32Array(128).map(rand32);
const ZT1 = rand32(), ZT2 = rand32();

// Which castling rights survive a move from or to a square.
const RIGHTS = new Uint8Array(128).fill(15);
RIGHTS[parse('e1')] = 12;
RIGHTS[parse('h1')] = 14;
RIGHTS[parse('a1')] = 13;
RIGHTS[parse('e8')] = 3;
RIGHTS[parse('h8')] = 11;
RIGHTS[parse('a8')] = 7;

// ---------------------------------------------------------------- the board

export class Board {
  at = new Uint8Array(128);
  turn: Side = WHITE;
  castle = 0; // 1 K, 2 Q, 4 k, 8 q
  ep = -1;
  half = 0;
  full = 1;
  kings = [0, 0]; // white, black
  h1 = 0;
  h2 = 0;
  /** The square of a pawn known to have the Ring, or -1. */
  bearer = -1;
  private log: number[] = [];
  /** Hashes of every position so far, for repetition. */
  past: number[] = [];

  constructor(fen = START) {
    this.load(fen);
  }

  load(fen: string) {
    const [rows, turn, castle, ep, half, full] = fen.split(' ');
    this.at.fill(0);
    rows.split('/').forEach((row, i) => {
      let f = 0;
      for (const c of row) {
        if (c >= '1' && c <= '8') f += +c;
        else {
          const s = square(f++, 7 - i);
          this.at[s] = LETTERS.indexOf(c);
          if (c === 'K') this.kings[0] = s;
          if (c === 'k') this.kings[1] = s;
        }
      }
    });
    this.turn = turn === 'b' ? BLACK : WHITE;
    this.castle = 0;
    for (const c of castle ?? '') this.castle |= ({ K: 1, Q: 2, k: 4, q: 8 } as Record<string, number>)[c] ?? 0;
    this.ep = ep && ep !== '-' ? parse(ep) : -1;
    this.half = +(half ?? 0);
    this.full = +(full ?? 1);
    this.log = [];
    this.past = [];
    this.rehash();
  }

  fen() {
    let out = '';
    for (let r = 7; r >= 0; r--) {
      let gap = 0;
      for (let f = 0; f < 8; f++) {
        const p = this.at[square(f, r)];
        if (!p) gap++;
        else {
          out += (gap || '') + LETTERS[p];
          gap = 0;
        }
      }
      out += (gap || '') + (r ? '/' : '');
    }
    const c = (this.castle & 1 ? 'K' : '') + (this.castle & 2 ? 'Q' : '') + (this.castle & 4 ? 'k' : '') + (this.castle & 8 ? 'q' : '');
    return `${out} ${this.turn ? 'b' : 'w'} ${c || '-'} ${this.ep < 0 ? '-' : name(this.ep)} ${this.half} ${this.full}`;
  }

  private rehash() {
    this.h1 = ZC1[this.castle];
    this.h2 = ZC2[this.castle];
    for (let s = 0; s < 128; s++) {
      if (s & 0x88 || !this.at[s]) continue;
      this.h1 ^= Z1[this.at[s] * 128 + s];
      this.h2 ^= Z2[this.at[s] * 128 + s];
    }
    if (this.turn) {
      this.h1 ^= ZT1;
      this.h2 ^= ZT2;
    }
    if (this.ep >= 0) {
      this.h1 ^= ZE1[this.ep];
      this.h2 ^= ZE2[this.ep];
    }
  }

  attacked(s: number, by: Side) {
    const at = this.at;
    const d = by ? 16 : -16; // where one of their pawns would be standing
    for (const x of [s + d - 1, s + d + 1]) if (!(x & 0x88) && at[x] === (by | P)) return true;
    for (let i = 0; i < 8; i++) {
      const x = s + KNIGHT[i];
      if (!(x & 0x88) && at[x] === (by | N)) return true;
      const y = s + KING[i];
      if (!(y & 0x88) && at[y] === (by | K)) return true;
    }
    for (let i = 0; i < 4; i++) {
      let x = s + DIAG[i];
      while (!(x & 0x88)) {
        const p = at[x];
        if (p) {
          if (p === (by | B) || p === (by | Q)) return true;
          break;
        }
        x += DIAG[i];
      }
      x = s + LINE[i];
      while (!(x & 0x88)) {
        const p = at[x];
        if (p) {
          if (p === (by | R) || p === (by | Q)) return true;
          break;
        }
        x += LINE[i];
      }
    }
    return false;
  }

  inCheck(side: Side = this.turn) {
    return this.attacked(this.kings[side >> 3], (side ^ 8) as Side);
  }

  /** Every move, some of which may leave the king hanging. */
  moves(capturesOnly = false): Move[] {
    const { at, turn } = this;
    const out: Move[] = [];
    const them = turn ^ 8;
    const add = (a: number, b: number, flags: number, pr = 0) => out.push(a | (b << 7) | (pr << 14) | (flags << 17));
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) {
        s += 7;
        continue;
      }
      const p = at[s];
      if (!p || (p & 8) !== turn) continue;
      const k = p & 7;
      if (k === P) {
        const d = turn ? -16 : 16;
        const last = turn ? 0 : 7;
        const one = s + d;
        if (!(one & 0x88) && !at[one]) {
          if (one >> 4 === last) {
            add(s, one, 0, Q);
            if (!capturesOnly) for (const x of [N, R, B]) add(s, one, 0, x);
          } else if (!capturesOnly) {
            add(s, one, 0);
            if (s >> 4 === (turn ? 6 : 1) && !at[one + d]) add(s, one + d, DOUBLE);
          }
        }
        for (const x of [one - 1, one + 1]) {
          if (x & 0x88) continue;
          if (at[x] && (at[x] & 8) === them) {
            if (x >> 4 === last) for (const q of [Q, N, R, B]) add(s, x, CAPTURE, q);
            else add(s, x, CAPTURE);
          } else if (x === this.ep) add(s, x, CAPTURE | EP);
        }
      } else if (k === N || k === K) {
        const steps = k === N ? KNIGHT : KING;
        for (let i = 0; i < 8; i++) {
          const x = s + steps[i];
          if (x & 0x88) continue;
          if (!at[x]) {
            if (!capturesOnly) add(s, x, 0);
          } else if ((at[x] & 8) === them) add(s, x, CAPTURE);
        }
        if (k === K && !capturesOnly) {
          const c = turn ? this.castle >> 2 : this.castle & 3;
          if (c && !this.attacked(s, them as Side)) {
            if (c & 1 && !at[s + 1] && !at[s + 2] && !this.attacked(s + 1, them as Side)) add(s, s + 2, CASTLE);
            if (c & 2 && !at[s - 1] && !at[s - 2] && !at[s - 3] && !this.attacked(s - 1, them as Side)) add(s, s - 2, CASTLE);
          }
        }
      } else {
        for (const dirs of k === B ? [DIAG] : k === R ? [LINE] : [DIAG, LINE]) {
          for (let i = 0; i < 4; i++) {
            let x = s + dirs[i];
            while (!(x & 0x88)) {
              if (at[x]) {
                if ((at[x] & 8) === them) add(s, x, CAPTURE);
                break;
              }
              if (!capturesOnly) add(s, x, 0);
              x += dirs[i];
            }
          }
        }
      }
    }
    return out;
  }

  legal(): Move[] {
    return this.moves().filter((m) => {
      const ok = this.make(m);
      this.unmake();
      return ok;
    });
  }

  private put(p: number, s: number) {
    this.at[s] = p;
    this.h1 ^= Z1[p * 128 + s];
    this.h2 ^= Z2[p * 128 + s];
  }
  private lift(s: number) {
    const p = this.at[s];
    this.at[s] = 0;
    this.h1 ^= Z1[p * 128 + s];
    this.h2 ^= Z2[p * 128 + s];
    return p;
  }

  /** Plays a move. False if it leaves the mover in check: unmake it either way. */
  make(m: Move) {
    const a = from(m), b = to(m), flags = m >> 17;
    const side = this.turn;
    const hitAt = flags & EP ? b + (side ? 16 : -16) : b;
    const hit = this.at[hitAt];
    this.past.push(this.h1, this.h2);
    this.log.push(m, hit, this.castle, this.ep, this.half, this.bearer);
    if (hit) this.lift(hitAt);
    const p = this.lift(a);
    const pr = (m >> 14) & 7;
    this.put(pr ? side | pr : p, b);
    if ((p & 7) === K) this.kings[side >> 3] = b;
    if (flags & CASTLE) {
      if (b > a) this.put(this.lift(b + 1), b - 1);
      else this.put(this.lift(b - 2), b + 1);
    }
    if (this.bearer === a) this.bearer = b;
    else if (this.bearer === hitAt) this.bearer = -1;
    this.h1 ^= ZC1[this.castle];
    this.h2 ^= ZC2[this.castle];
    this.castle &= RIGHTS[a] & RIGHTS[b];
    this.h1 ^= ZC1[this.castle] ^ ZT1;
    this.h2 ^= ZC2[this.castle] ^ ZT2;
    if (this.ep >= 0) {
      this.h1 ^= ZE1[this.ep];
      this.h2 ^= ZE2[this.ep];
    }
    // Only worth remembering when there is a pawn there to take it.
    this.ep = -1;
    if (flags & DOUBLE) {
      const enemy = (side ^ 8) | P;
      if ((!((b - 1) & 0x88) && this.at[b - 1] === enemy) || (!((b + 1) & 0x88) && this.at[b + 1] === enemy)) {
        this.ep = (a + b) >> 1;
        this.h1 ^= ZE1[this.ep];
        this.h2 ^= ZE2[this.ep];
      }
    }
    this.half = hit || (p & 7) === P ? 0 : this.half + 1;
    if (side) this.full++;
    this.turn = (side ^ 8) as Side;
    return !this.attacked(this.kings[side >> 3], this.turn);
  }

  unmake() {
    const log = this.log;
    this.bearer = log.pop()!;
    this.half = log.pop()!;
    this.ep = log.pop()!;
    this.castle = log.pop()!;
    const hit = log.pop()!;
    const m = log.pop()!;
    const a = from(m), b = to(m), flags = m >> 17;
    this.turn = (this.turn ^ 8) as Side;
    const side = this.turn;
    if (side) this.full--;
    const p = this.at[b];
    this.at[b] = 0;
    this.at[a] = (m >> 14) & 7 ? side | P : p;
    if (hit) this.at[flags & EP ? b + (side ? 16 : -16) : b] = hit;
    if ((p & 7) === K) this.kings[side >> 3] = a;
    if (flags & CASTLE) {
      const [x, y] = b > a ? [b - 1, b + 1] : [b + 1, b - 2];
      this.at[y] = this.at[x];
      this.at[x] = 0;
    }
    this.h2 = this.past.pop()!;
    this.h1 = this.past.pop()!;
  }

  makeNull() {
    this.past.push(this.h1, this.h2);
    this.log.push(this.ep, this.half);
    if (this.ep >= 0) {
      this.h1 ^= ZE1[this.ep];
      this.h2 ^= ZE2[this.ep];
    }
    this.ep = -1;
    this.half = 0;
    this.h1 ^= ZT1;
    this.h2 ^= ZT2;
    this.turn = (this.turn ^ 8) as Side;
  }
  unmakeNull() {
    this.half = this.log.pop()!;
    this.ep = this.log.pop()!;
    this.h2 = this.past.pop()!;
    this.h1 = this.past.pop()!;
    this.turn = (this.turn ^ 8) as Side;
  }

  /** How many times this position has stood before. */
  repeats() {
    let n = 0;
    const past = this.past;
    for (let i = past.length - 4, back = 2; i >= 0 && back <= this.half; i -= 4, back += 2) {
      if (past[i] === this.h1 && past[i + 1] === this.h2) n++;
    }
    return n;
  }

  /** Too little left on either side to give mate. */
  bare() {
    let minors = 0;
    const colours = [0, 0];
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) continue;
      const k = this.at[s] & 7;
      if (!k || k === K) continue;
      if (k === P || k === R || k === Q) return false;
      minors++;
      if (k === B) colours[((s >> 4) + s) & 1]++;
      else colours[0] = colours[1] = 99;
    }
    return minors < 2 || !colours[0] || !colours[1];
  }

  /** The move the way a scoresheet has it. Call before making it. */
  san(m: Move) {
    const p = this.at[from(m)];
    const k = p & 7;
    let s = '';
    if (isCastle(m)) s = to(m) > from(m) ? 'O-O' : 'O-O-O';
    else {
      const x = isCapture(m) ? 'x' : '';
      if (k === P) s = (x ? 'abcdefgh'[file(from(m))] + x : '') + name(to(m)) + (promo(m) ? '=' + LETTERS[promo(m)] : '');
      else {
        const rivals = this.legal().filter((o) => o !== m && to(o) === to(m) && this.at[from(o)] === p);
        let which = '';
        if (rivals.length) {
          if (!rivals.some((o) => file(from(o)) === file(from(m)))) which = name(from(m))[0];
          else if (!rivals.some((o) => rank(from(o)) === rank(from(m)))) which = name(from(m))[1];
          else which = name(from(m));
        }
        s = LETTERS[k] + which + x + name(to(m));
      }
    }
    this.make(m);
    if (this.inCheck()) s += this.legal().length ? '+' : '#';
    this.unmake();
    return s;
  }

  fromSan(text: string) {
    const clean = (t: string) => t.replace(/[+#!?]/g, '');
    return this.legal().find((m) => clean(this.san(m)) === clean(text));
  }
}

export function perft(b: Board, depth: number): number {
  if (!depth) return 1;
  let n = 0;
  for (const m of b.moves()) {
    if (b.make(m)) n += perft(b, depth - 1);
    b.unmake();
  }
  return n;
}
