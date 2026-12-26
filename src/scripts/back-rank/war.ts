// Where a war stands. Everything is worked out from three things: the moves so
// far, the square the Ring set out from, and when it was put on. So taking a
// move back is only a shorter list.
import { Board, WHITE, from, to, promo, isCapture, isCastle, isEp, P, letter, type Move } from './chess.ts';
import { MEETINGS, ROSTER } from './lore.ts';

/** Squares outside the engine are file + rank * 8. */
export const out = (s: number) => (s >> 4) * 8 + (s & 7);
export const into = (i: number) => (i >> 3) * 16 + (i & 7);

export interface Soldier { home: number; sq: number; piece: number }
export interface War {
  board: Board;
  line: Move[];
  san: string[];
  men: Soldier[];
  /** Where the Ring is, on the board, or -1. */
  ring: number;
  /** Who set out with it. */
  bearer: number;
  /** Sauron knows who has it. */
  known: boolean;
  /** The Ring is on, so nothing can take whoever is wearing it this move. */
  worn: boolean;
  /** Ply the Ring was taken on, or -1. */
  lostAt: number;
  /** `agreed` and `spent` are draws that nobody can see from the board. */
  end: null | 'fire' | 'west' | 'east' | 'stalemate' | 'repetition' | 'fifty' | 'bare' | 'agreed' | 'spent';
  /** Set when a side won because the other one resigned or ran out of time. */
  how?: 'resign' | 'time';
}

export function replay(line: Move[], bearer: number, wornAt: number): War {
  const board = new Board();
  const men: Soldier[] = [];
  for (let i = 0; i < 64; i++) if (board.at[into(i)]) men.push({ home: into(i), sq: into(i), piece: board.at[into(i)] });
  let ring = bearer, lostAt = -1, fire = false;
  const san: string[] = [];
  line.forEach((m, ply) => {
    san.push(board.san(m));
    const side = board.turn;
    const hit = isCapture(m) ? (isEp(m) ? to(m) + (side ? 16 : -16) : to(m)) : -1;
    if (hit >= 0) {
      men.find((s) => s.sq === hit)!.sq = -1;
      if (hit === ring) {
        ring = -1;
        lostAt = ply;
      }
    }
    const man = men.find((s) => s.sq === from(m))!;
    man.sq = to(m);
    if (promo(m)) man.piece = side | promo(m);
    if (isCastle(m)) {
      const [a, b] = to(m) > from(m) ? [to(m) + 1, to(m) - 1] : [to(m) - 2, to(m) + 1];
      men.find((s) => s.sq === a)!.sq = b;
    }
    if (ring === from(m)) {
      ring = to(m);
      if (ring >> 4 === 7) fire = true;
    }
    board.make(m);
  });
  let end: War['end'] = null;
  if (fire) end = 'fire';
  else if (!board.legal().length) end = board.inCheck() ? (board.turn ? 'west' : 'east') : 'stalemate';
  else if (board.repeats() >= 2) end = 'repetition';
  else if (board.half >= 100) end = 'fifty';
  else if (board.bare()) end = 'bare';
  return { board, line, san, men, ring, bearer, lostAt, end, known: ring >= 0 && wornAt >= 0 && line.length > wornAt, worn: ring >= 0 && wornAt >= 0 && (line.length === wornAt || line.length === wornAt + 1) };
}

/** The moves there are, given that the Ring may be on. */
export function choices(war: War): Move[] {
  const all = war.board.legal();
  if (!war.worn || war.board.turn === WHITE) return all;
  const seen = all.filter((m) => !(isCapture(m) && to(m) === war.ring));
  return seen.length ? seen : all;
}

/** Whether a side has enough left to ever win, for when the other runs out of time. */
export function canWin(board: Board, side: number): boolean {
  let minors = 0;
  for (let s = 0; s < 120; s++) {
    if (s & 0x88 || !board.at[s] || (board.at[s] & 8) !== side) continue;
    const k = letter(board.at[s] & 7).toLowerCase();
    if ('prq'.includes(k)) return true;
    if (k !== 'k') minors++;
  }
  return minors > 1;
}

/** Whether Sauron takes a draw. The score is the West's: he takes it if he is losing, or if it is late and level. */
export const takesDraw = (score: number, plies: number) => score > 120 || (plies >= 60 && score > -40);

export const nameOf = (s: Soldier) => ROSTER[s.home].name;
const KIND: Record<string, string> = { Q: 'queen', R: 'rook', B: 'bishop', N: 'knight' };

/** What happened, in a sentence. `was` is the war before the move. */
export function tell(was: War, m: Move): string {
  const man = was.men.find((s) => s.sq === from(m))!;
  const side = was.board.turn;
  const who = nameOf(man);
  let text: string;
  if (isCastle(m)) {
    const long = to(m) < from(m);
    text = side
      ? `Sauron pulls back behind ${long ? 'Orthanc' : 'Barad-dûr'}.`
      : `Aragorn goes in behind the walls of ${long ? 'Minas Tirith' : 'Helm\'s Deep'}.`;
  } else if (isCapture(m)) {
    const hit = isEp(m) ? to(m) + (side ? 16 : -16) : to(m);
    const gone = was.men.find((s) => s.sq === hit)!;
    const key = Object.entries(MEETINGS).find(([k]) => {
      const [a, b] = k.split(' ');
      return sq(a) === man.home && sq(b) === gone.home;
    });
    const promoted = (gone.piece & 7) !== P && wasPawn(gone.home);
    text = key && !promoted ? key[1] : promoted ? `${nameOf(gone)} was a ${KIND[letter(gone.piece & 7)]} for a while, and it was nice.` : ROSTER[gone.home].falls;
  } else text = `${cap(who)} to ${'abcdefgh'[to(m) & 7]}${(to(m) >> 4) + 1}.`;
  if (promo(m)) text += side ? ` ${cap(who)} gets through, and is made a ${KIND[letter(promo(m))]}.` : ` ${who} makes it to Mount Doom without the Ring, and is made a ${KIND[letter(promo(m))]} for the trouble.`;
  return text;
}
const sq = (n: string) => (+n[1] - 1) * 16 + n.charCodeAt(0) - 97;
const wasPawn = (home: number) => home >> 4 === 1 || home >> 4 === 6;
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export function pgn(war: War, west: string, east: string, clock?: { base: number; inc: number } | null) {
  const result = war.end === 'west' || war.end === 'fire' ? '1-0' : war.end === 'east' ? '0-1' : war.end ? '1/2-1/2' : '*';
  const d = new Date();
  const date = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  const moves = war.san.map((s, i) => (i % 2 ? s : `${i / 2 + 1}. ${s}`)).join(' ');
  const note = war.end === 'fire' ? ' {The Ring went into the fire.}' : '';
  const more = (clock ? `[TimeControl "${clock.base / 1000}${clock.inc ? `+${clock.inc / 1000}` : ''}"]\n` : '') + (war.how === 'time' || war.end === 'spent' ? '[Termination "time forfeit"]\n' : '');
  return `[Event "The War of the Ring"]\n[Site "Middle-earth"]\n[Date "${date}"]\n[White "${west}"]\n[Black "${east}"]\n[Result "${result}"]\n${more}\n${moves}${note} ${result}\n`;
}
