// Who you are playing against: an alpha-beta search, kept small. The tables are
// the well-known PeSTO ones, blended from middlegame to endgame by what is left.
import {
  Board, K, P, Q, R, B, WHITE, from, to, promo, isCapture, isEp, rank, type Move,
} from './chess.ts';

export const MATE = 30000;
const INF = 32000;

const rows = (t: string) => t.trim().split(/[\s,]+/).map(Number);
const MG_VALUE = [0, 82, 337, 365, 477, 1025, 0];
const EG_VALUE = [0, 94, 281, 297, 512, 936, 0];
const MG = [[], rows(`0 0 0 0 0 0 0 0 98 134 61 95 68 126 34 -11 -6 7 26 31 65 56 25 -20 -14 13 6 21 23 12 17 -23 -27 -2 -5 12 17 6 10 -25 -26 -4 -4 -10 3 3 33 -12 -35 -1 -20 -23 -15 24 38 -22 0 0 0 0 0 0 0 0`),
  rows(`-167 -89 -34 -49 61 -97 -15 -107 -73 -41 72 36 23 62 7 -17 -47 60 37 65 84 129 73 44 -9 17 19 53 37 69 18 22 -13 4 16 13 28 19 21 -8 -23 -9 12 10 19 17 25 -16 -29 -53 -12 -3 -1 18 -14 -19 -105 -21 -58 -33 -17 -28 -19 -23`),
  rows(`-29 4 -82 -37 -25 -42 7 -8 -26 16 -18 -13 30 59 18 -47 -16 37 43 40 35 50 37 -2 -4 5 19 50 37 37 7 -2 -6 13 13 26 34 12 10 4 0 15 15 15 14 27 18 10 4 15 16 0 7 21 33 1 -33 -3 -14 -21 -13 -12 -39 -21`),
  rows(`32 42 32 51 63 9 31 43 27 32 58 62 80 67 26 44 -5 19 26 36 17 45 61 16 -24 -11 7 26 24 35 -8 -20 -36 -26 -12 -1 9 -7 6 -23 -45 -25 -16 -17 3 0 -5 -33 -44 -16 -20 -9 -1 11 -6 -71 -19 -13 1 17 16 7 -37 -26`),
  rows(`-28 0 29 12 59 44 43 45 -24 -39 -5 1 -16 57 28 54 -13 -17 7 8 29 56 47 57 -27 -27 -16 -16 -1 17 -2 1 -9 -26 -9 -10 -2 -4 3 -3 -14 2 -11 -2 -5 2 14 5 -35 -8 11 2 8 15 -3 1 -1 -18 -9 10 -15 -25 -31 -50`),
  rows(`-65 23 16 -15 -56 -34 2 13 29 -1 -20 -7 -8 -4 -38 -29 -9 24 2 -16 -20 6 22 -22 -17 -20 -12 -27 -30 -25 -14 -36 -49 -1 -27 -39 -46 -44 -33 -51 -14 -14 -22 -46 -44 -30 -15 -27 1 7 -8 -64 -43 -16 9 8 -15 36 12 -54 8 -28 24 14`)];
const EG = [[], rows(`0 0 0 0 0 0 0 0 178 173 158 134 147 132 165 187 94 100 85 67 56 53 82 84 32 24 13 5 -2 4 17 17 13 9 -3 -7 -7 -8 3 -1 4 7 -6 1 0 -5 -1 -8 13 8 8 10 13 0 2 -7 0 0 0 0 0 0 0 0`),
  rows(`-58 -38 -13 -28 -31 -27 -63 -99 -25 -8 -25 -2 -9 -25 -24 -52 -24 -20 10 9 -1 -9 -19 -41 -17 3 22 22 22 11 8 -18 -18 -6 16 25 16 17 4 -18 -23 -3 -1 15 10 -3 -20 -22 -42 -20 -10 -5 -2 -20 -23 -44 -29 -51 -23 -15 -22 -18 -50 -64`),
  rows(`-14 -21 -11 -8 -7 -9 -17 -24 -8 -4 7 -12 -3 -13 -4 -14 2 -8 0 -1 -2 6 0 4 -3 9 12 9 14 10 3 2 -6 3 13 19 7 10 -3 -9 -12 -3 8 10 13 3 -7 -15 -14 -18 -7 -1 4 -9 -15 -27 -23 -9 -23 -5 -9 -16 -5 -17`),
  rows(`13 10 18 15 12 12 8 5 11 13 13 11 -3 3 8 3 7 7 7 5 4 -3 -5 -3 4 3 13 1 2 1 -1 2 3 5 8 4 -5 -6 -8 -11 -4 0 -5 -1 -7 -12 -8 -16 -6 -6 0 2 -9 -9 -11 -3 -9 2 3 -1 -5 -13 4 -20`),
  rows(`-9 22 22 27 27 19 10 20 -17 20 32 41 58 25 30 0 -20 6 9 49 47 35 19 9 3 22 24 45 57 40 57 36 -18 28 19 47 31 34 39 23 -16 -27 15 6 9 17 10 5 -22 -23 -30 -16 -16 -23 -36 -32 -33 -28 -22 -43 -5 -32 -20 -41`),
  rows(`-74 -35 -18 -18 -11 15 4 -17 -12 17 14 17 17 38 23 11 10 17 23 15 20 45 44 13 -8 22 24 27 26 33 26 3 -18 -4 21 24 27 23 9 -11 -19 -3 11 21 23 16 7 -9 -27 -11 4 13 14 4 -5 -17 -53 -34 -21 -11 -28 -14 -24 -43`)];
const PHASE = [0, 0, 1, 1, 2, 4, 0];

const mg = new Int16Array(16 * 128), eg = new Int16Array(16 * 128);
for (let k = 1; k <= 6; k++) {
  for (let s = 0; s < 120; s++) {
    if (s & 0x88) continue;
    const f = s & 7, r = s >> 4;
    mg[k * 128 + s] = MG_VALUE[k] + MG[k][(7 - r) * 8 + f];
    eg[k * 128 + s] = EG_VALUE[k] + EG[k][(7 - r) * 8 + f];
    mg[(k | 8) * 128 + s] = MG_VALUE[k] + MG[k][r * 8 + f];
    eg[(k | 8) * 128 + s] = EG_VALUE[k] + EG[k][r * 8 + f];
  }
}
const PASSED = [0, 4, 8, 16, 34, 62, 100, 0];

const pawns = [new Int8Array(8), new Int8Array(8)]; // on each file: the rearmost, or none
const front = [new Int8Array(8), new Int8Array(8)];
const count = [new Int8Array(8), new Int8Array(8)];

/** How good it looks for whoever is to move, in hundredths of a pawn. */
export function evaluate(b: Board): number {
  const at = b.at;
  let m = 0, e = 0, phase = 0, wb = 0, bb = 0;
  pawns[0].fill(9);
  front[0].fill(-1);
  pawns[1].fill(-1);
  front[1].fill(9);
  count[0].fill(0);
  count[1].fill(0);
  for (let s = 0; s < 120; s++) {
    if (s & 0x88) {
      s += 7;
      continue;
    }
    const p = at[s];
    if (!p) continue;
    const i = p * 128 + s;
    const k = p & 7, f = s & 7, r = s >> 4;
    phase += PHASE[k];
    if (p & 8) {
      m -= mg[i];
      e -= eg[i];
      if (k === P) {
        if (r > pawns[1][f]) pawns[1][f] = r;
        if (r < front[1][f]) front[1][f] = r;
        count[1][f]++;
      } else if (k === B) bb++;
    } else {
      m += mg[i];
      e += eg[i];
      if (k === P) {
        if (r < pawns[0][f]) pawns[0][f] = r;
        if (r > front[0][f]) front[0][f] = r;
        count[0][f]++;
      } else if (k === B) wb++;
    }
  }
  if (wb > 1) { m += 24; e += 42; }
  if (bb > 1) { m -= 24; e -= 42; }
  for (let f = 0; f < 8; f++) {
    for (let c = 0; c < 2; c++) {
      if (!count[c][f]) continue;
      const sign = c ? -1 : 1;
      if (count[c][f] > 1) { m -= 8 * sign; e -= 18 * sign; }
      if (!(f && count[c][f - 1]) && !(f < 7 && count[c][f + 1])) { m -= 10 * sign; e -= 12 * sign; }
      const r = front[c][f];
      let clear = true;
      for (let g = Math.max(0, f - 1); g <= Math.min(7, f + 1); g++) {
        if (c ? pawns[0][g] < r : pawns[1][g] > r) clear = false;
      }
      if (clear) {
        const go = c ? 7 - r : r;
        m += (PASSED[go] >> 2) * sign;
        e += PASSED[go] * sign;
      }
    }
  }
  // Rooks on open files, mobility for the long-range men, and pawns before a king.
  for (let s = 0; s < 120; s++) {
    if (s & 0x88) {
      s += 7;
      continue;
    }
    const p = at[s];
    const k = p & 7;
    if (k < B) continue;
    const sign = p & 8 ? -1 : 1, c = p >> 3, f = s & 7;
    if (k === K) {
      if (phase > 10) {
        let shield = 0;
        for (let g = Math.max(0, f - 1); g <= Math.min(7, f + 1); g++) {
          if (!count[c][g]) shield -= count[c ^ 1][g] ? 14 : 24;
        }
        m += shield * sign;
      }
      continue;
    }
    if (k === R && !count[c][f]) m += (count[c ^ 1][f] ? 10 : 22) * sign;
    let n = 0;
    if (k !== R) for (const d of [15, 17, -15, -17]) for (let x = s + d; !(x & 0x88); x += d) { n++; if (at[x]) break; }
    if (k !== B) for (const d of [1, -1, 16, -16]) for (let x = s + d; !(x & 0x88); x += d) { n++; if (at[x]) break; }
    const w = k === Q ? 1 : k === R ? 2 : 4;
    m += (n - (k === Q ? 13 : 6)) * w * sign;
    e += (n - (k === Q ? 13 : 6)) * (w + 1) * sign;
  }
  const g = Math.min(24, phase);
  let v = (m * g + e * (24 - g)) / 24;
  // Once he knows who has the Ring he can think of little else.
  if (b.bearer >= 0) v += 120 + 45 * rank(b.bearer);
  return Math.round(b.turn ? -v : v) + 10;
}

// ---------------------------------------------------------------- the search

const BITS = 19;
const SIZE = 1 << BITS;
const tKey = new Int32Array(SIZE), tMove = new Int32Array(SIZE);
const tScore = new Int16Array(SIZE), tInfo = new Uint8Array(SIZE); // depth << 2 | bound
const EXACT = 1, LOWER = 2, UPPER = 3;

const VALUE = [0, 100, 320, 330, 500, 950, 20000];

export interface Limits {
  ms: number;
  depth?: number;
  /** How far, in hundredths of a pawn, a move's score can be misjudged. */
  slack?: number;
  /** A square nothing may capture on this move: the Ring is on. */
  hidden?: number;
}
export interface Thought {
  move: Move;
  /** For whoever is to move. */
  score: number;
  depth: number;
  nodes: number;
}

export function think(b: Board, { ms, depth: deepest = 40, slack = 0, hidden = -1 }: Limits): Thought {
  const start = performance.now();
  const stopAt = start + ms;
  let nodes = 0;
  let stopped = false;
  const killers = new Int32Array(256);
  const history = new Int32Array(16 * 128);
  tKey.fill(0);
  tInfo.fill(0);

  const order = (moves: Move[], best: Move, ply: number) => {
    const scores = moves.map((m) => {
      if (m === best) return 1e9;
      if (isCapture(m)) return 1e6 + VALUE[isEp(m) ? P : b.at[to(m)] & 7] * 16 - (b.at[from(m)] & 7) + promo(m) * 1000;
      if (promo(m)) return 9e5 + promo(m);
      if (m === killers[ply * 2]) return 8e5;
      if (m === killers[ply * 2 + 1]) return 7e5;
      return history[b.at[from(m)] * 128 + to(m)];
    });
    return (i: number) => {
      let top = i;
      for (let j = i + 1; j < moves.length; j++) if (scores[j] > scores[top]) top = j;
      [moves[i], moves[top]] = [moves[top], moves[i]];
      [scores[i], scores[top]] = [scores[top], scores[i]];
      return moves[i];
    };
  };

  function quiet(alpha: number, beta: number, ply: number): number {
    if ((++nodes & 2047) === 0 && performance.now() > stopAt) stopped = true;
    if (stopped) return 0;
    if (b.bearer >= 0 && rank(b.bearer) === 7) return b.turn ? -MATE + ply : MATE - ply;
    const check = ply < 60 && b.inCheck();
    let best = check ? -MATE + ply : evaluate(b);
    if (!check) {
      if (best >= beta) return best;
      if (best > alpha) alpha = best;
    }
    const still = best;
    const moves = b.moves(!check);
    const next = order(moves, 0, Math.min(ply, 120));
    for (let i = 0; i < moves.length; i++) {
      const m = next(i);
      if (!check && !promo(m) && still + VALUE[isEp(m) ? P : b.at[to(m)] & 7] + 180 < alpha && to(m) !== b.bearer) continue;
      if (!b.make(m)) {
        b.unmake();
        continue;
      }
      const v = -quiet(-beta, -alpha, ply + 1);
      b.unmake();
      if (stopped) return 0;
      if (v > best) best = v;
      if (v > alpha) alpha = v;
      if (alpha >= beta) break;
    }
    return best;
  }

  function search(depth: number, alpha: number, beta: number, ply: number, canNull: boolean): number {
    if (b.bearer >= 0 && rank(b.bearer) === 7) return b.turn ? -MATE + ply : MATE - ply;
    if (ply && (b.half >= 100 || b.repeats() || (b.half > 0 && nodes % 8 === 0 && b.bare()))) return 0;
    const check = b.inCheck();
    if (check && ply < 80) depth++;
    if (depth <= 0) return quiet(alpha, beta, ply);
    if ((++nodes & 2047) === 0 && performance.now() > stopAt) stopped = true;
    if (stopped) return 0;

    const salt = b.bearer >= 0 ? (b.bearer + 1) * 0x9e3779b1 : 0;
    const row = ((b.h1 ^ salt) >>> 0) & (SIZE - 1);
    const key = b.h2 ^ salt || 1;
    let best0 = 0;
    if (tKey[row] === key) {
      best0 = tMove[row];
      const info = tInfo[row];
      if (ply && info >> 2 >= depth) {
        let s = tScore[row];
        if (s > MATE - 500) s -= ply;
        else if (s < -MATE + 500) s += ply;
        const bound = info & 3;
        if (bound === EXACT || (bound === LOWER && s >= beta) || (bound === UPPER && s <= alpha)) return s;
      }
    }
    const pv = beta - alpha > 1;
    const guess = check ? -INF : evaluate(b);
    if (!pv && !check && depth <= 5 && guess - 95 * depth >= beta && Math.abs(beta) < MATE - 500) return guess;
    if (canNull && !pv && !check && depth >= 3 && guess >= beta && hasMen(b)) {
      b.makeNull();
      const v = -search(depth - 3 - (depth >> 2), -beta, -beta + 1, ply + 1, false);
      b.unmakeNull();
      if (stopped) return 0;
      if (v >= beta) return v > MATE - 500 ? beta : v;
    }

    const moves = b.moves();
    const next = order(moves, best0, ply);
    let best = -INF, bestMove = 0, played = 0;
    const alpha0 = alpha;
    for (let i = 0; i < moves.length; i++) {
      const m = next(i);
      if (!ply && hidden >= 0 && to(m) === hidden && isCapture(m) && !onlyHidden) continue;
      if (!b.make(m)) {
        b.unmake();
        continue;
      }
      played++;
      const calm = !isCapture(m) && !promo(m);
      let v: number;
      if (played === 1) v = -search(depth - 1, -beta, -alpha, ply + 1, true);
      else {
        let less = 0;
        if (depth >= 3 && played > 3 && calm && !check) {
          less = 1 + (played > 8 ? 1 : 0) + (depth > 6 ? 1 : 0);
          if (pv && less > 1) less--;
        }
        v = -search(depth - 1 - less, -alpha - 1, -alpha, ply + 1, true);
        if (less && v > alpha) v = -search(depth - 1, -alpha - 1, -alpha, ply + 1, true);
        if (v > alpha && v < beta) v = -search(depth - 1, -beta, -alpha, ply + 1, true);
      }
      b.unmake();
      if (stopped) return 0;
      if (v > best) {
        best = v;
        bestMove = m;
        if (!ply) {
          rootMove = m;
          rootScore = v;
        }
      }
      if (v > alpha) alpha = v;
      if (alpha >= beta) {
        if (calm) {
          if (killers[ply * 2] !== m) {
            killers[ply * 2 + 1] = killers[ply * 2];
            killers[ply * 2] = m;
          }
          const h = b.at[from(m)] * 128 + to(m);
          history[h] += depth * depth;
          if (history[h] > 6e5) for (let j = 0; j < history.length; j++) history[j] >>= 1;
        }
        break;
      }
    }
    if (!played) return check ? -MATE + ply : 0;
    tKey[row] = key;
    tMove[row] = bestMove;
    tScore[row] = best > MATE - 500 ? best + ply : best < -MATE + 500 ? best - ply : best;
    tInfo[row] = (Math.min(depth, 60) << 2) | (best >= beta ? LOWER : best > alpha0 ? EXACT : UPPER);
    return best;
  }

  const legal = b.legal();
  const onlyHidden = hidden >= 0 && legal.every((m) => isCapture(m) && to(m) === hidden);
  const allowed = legal.filter((m) => onlyHidden || !(isCapture(m) && to(m) === hidden));
  let rootMove = allowed[0] ?? 0;
  let rootScore = 0;
  let reached = 0;
  if (!allowed.length) return { move: 0, score: b.inCheck() ? -MATE : 0, depth: 0, nodes };

  if (slack) {
    // A weaker player: every move is looked at, and none of them judged quite right.
    let best = -INF, pick = allowed[0], honest = 0;
    for (let d = 1; d <= deepest && !stopped; d++) {
      const seen: [Move, number][] = [];
      for (const m of allowed) {
        b.make(m);
        const v = -search(d - 1, -INF, INF, 1, true);
        b.unmake();
        if (stopped) break;
        seen.push([m, v]);
      }
      if (stopped) break;
      reached = d;
      best = -INF;
      for (const [m, v] of seen) {
        const felt = v > MATE - 500 ? v : v + (Math.random() + Math.random() - 1) * slack;
        if (felt > best) {
          best = felt;
          pick = m;
          honest = v;
        }
      }
    }
    return { move: pick, score: honest, depth: reached, nodes };
  }

  for (let d = 1; d <= deepest; d++) {
    const keep = rootMove, was = rootScore;
    search(d, -INF, INF, 0, false);
    if (stopped) {
      // A half-finished look still counts if it got through at least one move.
      if (!rootMove) [rootMove, rootScore] = [keep, was];
      break;
    }
    reached = d;
    if (Math.abs(rootScore) > MATE - 500 || allowed.length === 1) break;
    if (performance.now() - start > ms * 0.55) break;
  }
  return { move: rootMove, score: rootScore, depth: reached, nodes };
}

const hasMen = (b: Board) => {
  for (let s = 0; s < 120; s++) {
    if (s & 0x88) continue;
    const p = b.at[s];
    if (p && (p & 8) === b.turn && (p & 7) > P && (p & 7) < K) return true;
  }
  return false;
};

/**
 * Where Sauron would strike if it were his move and not yours. This is what the
 * Eye looks at. Null if there is nothing in particular he wants.
 */
export function gaze(b: Board, ms = 160): { square: number; from: number } | null {
  if (b.turn !== WHITE) return null;
  if (b.inCheck()) return { square: b.kings[0], from: -1 };
  const now = -evaluate(b);
  b.makeNull();
  const t = think(b, { ms, depth: 6 });
  b.unmakeNull();
  if (!t.move) return null;
  const strikes = isCapture(t.move) || t.score > MATE - 500;
  return strikes && t.score > now + 60 ? { square: to(t.move), from: from(t.move) } : null;
}

