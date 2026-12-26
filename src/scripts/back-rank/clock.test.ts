import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Clock, face } from './clock.ts';

const rig = (base: number, inc: number) => {
  const t = { now: 0 };
  return { t, c: new Clock(base, inc, () => t.now) };
};

test('only the side to move loses time, and gets the increment back', () => {
  const { t, c } = rig(60_000, 2000);
  c.start(0);
  t.now = 5000;
  assert.equal(c.time(0), 55_000);
  assert.equal(c.time(1), 60_000);
  c.press(0);
  t.now = 9000; // the board is turning, and nobody pays for it
  assert.equal(c.time(0), 57_000);
  c.start(1);
  t.now = 10_000;
  assert.equal(c.time(1), 59_000);
  assert.equal(c.time(0), 57_000);
});

test('it stops at nothing', () => {
  const { t, c } = rig(1000, 0);
  c.start(1);
  t.now = 5000;
  assert.equal(c.time(1), 0);
});

test('taking a move back takes its time back', () => {
  const { t, c } = rig(60_000, 0);
  c.start(0); t.now = 10_000; c.press(0);
  c.start(1); t.now = 30_000; c.press(1);
  c.start(0); t.now = 31_000;
  c.rewind(1);
  assert.deepEqual([c.time(0), c.time(1)], [50_000, 60_000]);
  c.rewind(0);
  assert.deepEqual([c.time(0), c.time(1)], [60_000, 60_000]);
});

test('it can be put away and picked up mid-think', () => {
  const { t, c } = rig(60_000, 3000);
  c.start(0); t.now = 10_000; c.press(0);
  c.start(1); t.now = 14_000;
  const d = Clock.from(JSON.parse(JSON.stringify(c)), () => t.now);
  assert.deepEqual([d.time(0), d.time(1), d.inc, d.running], [53_000, 56_000, 3000, -1]);
  d.rewind(0);
  assert.equal(d.time(0), 60_000);
});

test('the face', () => {
  assert.equal(face(300_000), '5:00');
  assert.equal(face(299_100), '5:00');
  assert.equal(face(61_000), '1:01');
  assert.equal(face(59_001), '1:00');
  assert.equal(face(10_000), '0:10');
  assert.equal(face(9990), '0:09.9');
  assert.equal(face(0), '0:00.0');
});
