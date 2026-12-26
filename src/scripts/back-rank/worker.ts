// Sauron thinks in here, off the main thread, so the fires keep burning.
import { Board, WHITE, type Move } from './chess';
import { gaze, think } from './search';

export type Level = 0 | 1 | 2 | 3;
export type Ask =
  | { id: number; kind: 'think'; line: Move[]; level: Level; bearer: number; hidden: number; ms?: number }
  | { id: number; kind: 'counsel'; line: Move[]; bearer: number }
  | { id: number; kind: 'gaze'; line: Move[] };
export interface Answer { id: number; move: Move; score: number; at: number }

const LEVELS = [
  { ms: 300, depth: 2, slack: 170 },
  { ms: 700, depth: 4, slack: 45 },
  { ms: 1500 },
  { ms: 3200 }, // with the Ring on his hand
];

onmessage = ({ data }: MessageEvent<Ask>) => {
  const b = new Board();
  for (const m of data.line) b.make(m);
  let move = 0, score = 0, at = -1;
  if (data.kind === 'gaze') at = gaze(b)?.square ?? -1;
  else if (data.kind === 'counsel') {
    // Your own side knows who has the Ring, so its advice allows for that.
    b.bearer = data.bearer;
    ({ move, score } = think(b, { ms: 1100 }));
  } else {
    b.bearer = data.bearer;
    const limits = { ...LEVELS[data.level], hidden: data.hidden };
    if (data.ms) limits.ms = Math.min(limits.ms, data.ms);
    // Not the same opening every time.
    if (data.line.length < 8 && !limits.slack) Object.assign(limits, { slack: 26, depth: 5 });
    ({ move, score } = think(b, limits));
  }
  // Scores go out as White sees them.
  const white = b.turn === WHITE ? score : -score;
  postMessage({ id: data.id, move, score: white, at } satisfies Answer);
};
