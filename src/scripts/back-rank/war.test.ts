import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Board, parse, type Move } from './chess.ts';
import { FIRE, IMMORTAL, MEETINGS, ROSTER } from './lore.ts';
import { choices, into, out, pgn, replay, tell } from './war.ts';

const play = (sans: string) => {
  const b = new Board();
  return sans.split(' ').map((s) => {
    const m = b.fromSan(s);
    assert.ok(m, s);
    b.make(m);
    return m;
  });
};
const RUN = 'e4 d5 exd5 c6 dxc6 a6 cxb7 a5';

test('the Ring goes where its bearer goes, and into the fire at the end', () => {
  const line = play(RUN);
  const w = replay(line, parse('e2'), -1);
  assert.equal(w.ring, parse('b7'));
  assert.equal(w.end, null);
  assert.equal(w.known, false);
  const b = w.board;
  const done = replay([...line, b.fromSan('bxa8=Q')!], parse('e2'), -1);
  assert.equal(done.end, 'fire');
  assert.match(pgn(done, 'You', 'Sauron'), /1-0/);
  // Somebody else on the same road is only a promotion.
  const other = replay([...line, b.fromSan('bxa8=Q')!], parse('a2'), -1);
  assert.equal(other.end, null);
  assert.equal(other.ring, parse('a2'));
});

test('taking the bearer takes the Ring', () => {
  const w = replay(play('e4 d5 a3 dxe4'), parse('e2'), -1);
  assert.equal(w.ring, -1);
  assert.equal(w.lostAt, 3);
  assert.match(tell(replay(play('e4 d5 a3'), parse('e2'), -1), w.line[3]), /Sam is taken/);
});

test('taken in passing counts too', () => {
  const w = replay(play('e4 a6 a3 d5 a4 d4 c4 dxc3'), parse('c2'), -1);
  assert.equal(w.ring, -1);
  assert.equal(w.men.find((s) => s.home === parse('c2'))!.sq, -1);
});

test('with the Ring on he cannot be taken, for one move', () => {
  const line = play('e4 d5');
  // On at ply 2, then White plays a quiet move.
  const w = replay([...line, new Board(replay(line, parse('e2'), 2).board.fen()).fromSan('a3') as Move], parse('e2'), 2);
  assert.ok(w.worn && w.known);
  assert.ok(w.board.legal().some((m) => w.board.san(m) === 'dxe4'));
  assert.ok(!choices(w).some((m) => w.board.san(m) === 'dxe4'));
  const next = replay([...w.line, w.board.fromSan('h6')!, ], parse('e2'), 2);
  assert.ok(!next.worn && next.known);
});

test('taking moves back forgets what happened in them', () => {
  const line = play('e4 d5 a3 dxe4');
  assert.equal(replay(line.slice(0, 2), parse('e2'), -1).ring, parse('e4'));
});

test('the whole Immortal Game can be told', () => {
  const line = play(IMMORTAL.map((m) => m.san).join(' '));
  for (let i = 0; i < line.length; i++) {
    const w = replay(line.slice(0, i), -1, -1);
    const said = tell(w, line[i]);
    assert.ok(said && !/undefined|null/.test(said), said);
  }
  const w = replay(line, -1, -1);
  assert.equal(w.end, 'west');
  assert.equal(w.men.filter((s) => s.sq >= 0).length, new Set(w.men.filter((s) => s.sq >= 0).map((s) => s.sq)).size);
  for (const s of w.men) if (s.sq >= 0) assert.equal(w.board.at[s.sq], s.piece);
});

test('everybody has a name and something said about them', () => {
  assert.equal(Object.keys(ROSTER).length, 32);
  for (const [s, p] of Object.entries(ROSTER)) assert.ok(p.falls || /Aragorn|Sauron/.test(p.name), s);
  for (const k of Object.keys(MEETINGS)) for (const s of k.split(' ')) assert.ok(ROSTER[parse(s)], k);
  assert.equal(Object.keys(FIRE).length, 8);
  for (let i = 0; i < 64; i++) assert.equal(out(into(i)), i);
});
