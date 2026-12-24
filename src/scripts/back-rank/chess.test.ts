import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Board, START, WHITE, name, parse, perft, to, from } from './chess.ts';
import { MATE, gaze, think } from './search.ts';
import { IMMORTAL } from './lore.ts';

// Counts everyone who writes one of these checks against.
test('move generation agrees with the known node counts', () => {
  const known: [string, number[]][] = [
    [START, [20, 400, 8902, 197281]],
    ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', [48, 2039, 97862]],
    ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', [14, 191, 2812, 43238]],
    ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', [6, 264, 9467]],
    ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', [44, 1486, 62379]],
  ];
  for (const [fen, counts] of known) {
    const b = new Board(fen);
    counts.forEach((n, i) => assert.equal(perft(b, i + 1), n, `${fen} at depth ${i + 1}`));
    const again = new Board(b.fen());
    assert.deepEqual([b.h1, b.h2], [again.h1, again.h2], 'the hash comes back to where it was');
  }
});

test('the hash after moves matches one worked out from scratch', () => {
  const b = new Board();
  for (const san of ['e4', 'Nf6', 'e5', 'd5', 'exd6', 'cxd6', 'Nf3', 'g6', 'Be2', 'Bg7', 'O-O', 'O-O']) {
    const m = b.fromSan(san);
    assert.ok(m, san);
    assert.equal(b.san(m), san);
    b.make(m);
    const c = new Board(b.fen());
    assert.deepEqual([b.h1, b.h2], [c.h1, c.h2], san);
  }
});

test('the Immortal Game is legal all the way to mate', () => {
  const b = new Board();
  for (const { san } of IMMORTAL) {
    const m = b.fromSan(san);
    assert.ok(m, `${san} in ${b.fen()}`);
    assert.equal(b.san(m), san);
    b.make(m);
  }
  assert.ok(b.inCheck());
  assert.equal(b.legal().length, 0);
});

test('it finds mates and hanging queens', () => {
  const mates: [string, string][] = [
    ['6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', 'Rd8#'],
    ['r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', 'Qxf7#'],
    ['r1b3kr/ppp1Bp1p/1b6/n2P4/2p3q1/2Q2N2/P4PPP/RN2R1K1 w - - 1 1', 'Qxh8+'],
  ];
  for (const [fen, san] of mates) {
    const b = new Board(fen);
    const t = think(b, { ms: 1500, depth: 8 });
    assert.equal(b.san(t.move), san);
    assert.ok(t.score > MATE - 500, `${san}: ${t.score}`);
  }
  const b = new Board('rnb1kbnr/pppp1ppp/8/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3');
  assert.equal(b.san(think(b, { ms: 400 }).move), 'Nxh4');
});

test('draws are seen', () => {
  assert.equal(new Board('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1').legal().length, 0);
  assert.ok(new Board('8/8/4k3/8/8/3NK3/8/8 w - - 0 1').bare());
  assert.ok(!new Board('8/8/4k3/8/4P3/4K3/8/8 w - - 0 1').bare());
  const b = new Board();
  for (const s of ['Nf3', 'Nf6', 'Ng1', 'Ng8', 'Nf3', 'Nf6', 'Ng1', 'Ng8']) b.make(b.fromSan(s)!);
  assert.equal(b.repeats(), 2);
});

test('once he knows who has the Ring, he goes for it', () => {
  // A knight on one side of the rook, a pawn on the other.
  const fen = '4k3/8/P5rN/8/8/8/8/4K3 b - - 0 1';
  assert.equal(name(to(think(new Board(fen), { ms: 300, depth: 1 }).move)), 'h6', 'normally the knight');
  const b = new Board(fen);
  b.bearer = parse('a6');
  assert.equal(name(to(think(b, { ms: 300, depth: 1 }).move)), 'a6', 'but not when the pawn has the Ring');
});

test('the Ring in the fire ends it, and unmaking a move gives it back', () => {
  const b = new Board('4k3/P7/8/8/8/8/6r1/1N2K3 w - - 0 1');
  b.bearer = parse('a7');
  const t = think(b, { ms: 300 });
  assert.equal(name(to(t.move)), 'a8');
  assert.ok(t.score > MATE - 500);
  b.make(t.move);
  assert.equal(b.bearer, parse('a8'));
  b.unmake();
  assert.equal(b.bearer, parse('a7'));
});

test('a hidden bearer is not taken, unless there is nothing else', () => {
  const b = new Board('4k3/8/8/3p4/4P3/8/8/4K3 b - - 0 1');
  for (let i = 0; i < 3; i++) assert.notEqual(name(to(think(b, { ms: 60, hidden: parse('e4') }).move)), 'e4');
  const weak = think(b, { ms: 60, slack: 100, depth: 2, hidden: parse('e4') });
  assert.notEqual(name(to(weak.move)), 'e4');
});

test('the Eye looks at what is hanging, and nowhere when nothing is', () => {
  const b = new Board('rnb1k1nr/pppp1ppp/8/4p3/1b2P2q/2N3N1/PPPP1PPP/R1BQKB1R w KQkq - 0 1');
  b.load('4k3/8/8/8/3r4/8/3N4/4K1R1 w - - 0 1');
  assert.equal(gaze(new Board('4k3/8/8/3r4/8/8/8/3N3K w - - 0 1'))?.square, parse('d1'));
  assert.equal(gaze(new Board()), null);
  assert.equal(b.turn, WHITE);
  assert.ok(from(b.legal()[0]) >= 0);
});
