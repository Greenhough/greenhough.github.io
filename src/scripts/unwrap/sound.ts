// Every sound on /unwrap, made in the browser. Nothing is recorded or downloaded.

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/** Seconds in a beat of the carol. */
export const BEAT = 0.37;

// "We Wish You a Merry Christmas", traditional: [midi note, beats].
// The first two lines are sixteen notes, one for each letter of YOUR GIFT NYT GAMES.
const LINE = [1, 1, 0.5, 0.5, 0.5, 0.5, 1, 1];
export const LETTERS: [number, number][] = [
  ...[74, 79, 79, 81, 79, 78, 76, 76].map((n, i): [number, number] => [n, LINE[i]]),
  ...[76, 81, 81, 83, 81, 79, 78, 74].map((n, i): [number, number] => [n, LINE[i]]),
];
const REST: [number, number][] = [
  ...[74, 83, 83, 84, 83, 81, 79, 76].map((n, i): [number, number] => [n, LINE[i]]),
  [74, 0.5], [74, 0.5], [76, 1], [81, 1], [78, 1], [79, 3],
];
// Two low notes at the head of each bar, by beat.
const BASS: [number, number, number][] = [
  [1, 55, 59], [4, 48, 55], [7, 57, 61], [10, 50, 57],
  [13, 55, 59], [16, 48, 55], [19, 48, 57], [21, 50, 60], [22, 43, 59],
];

/** The beat each letter turns on. */
export const LETTER_BEATS = LETTERS.map((_, i) => LETTERS.slice(0, i).reduce((s, n) => s + n[1], 0));
/** The beat the last note lands on. */
export const LAST_BEAT = 22;

export function createSound() {
  let ctx: AudioContext | null = null;
  let out: GainNode;
  let hall: ConvolverNode;
  let muted = false;

  /** Browsers only allow this from inside a click or a tap. */
  function wake() {
    if (!ctx) {
      try {
        ctx = new AudioContext();
      } catch {
        return;
      }
      out = ctx.createGain();
      out.gain.value = muted ? 0 : 0.7;
      const limit = ctx.createDynamicsCompressor();
      out.connect(limit).connect(ctx.destination);

      // The room: two seconds of noise, dying away.
      const length = ctx.sampleRate * 2.4;
      const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = impulse.getChannelData(c);
        for (let i = 0; i < length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3.2;
      }
      hall = ctx.createConvolver();
      hall.buffer = impulse;
      const wet = ctx.createGain();
      wet.gain.value = 0.28;
      hall.connect(wet).connect(out);
    }
    if (ctx.state === 'suspended') ctx.resume();
  }

  /** One tooth of a music box. */
  function chime(midi: number, at = 0, level = 0.24, ring = 1.6) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    for (const [ratio, gain, life] of [[1, 1, 1], [3.01, 0.22, 0.4], [6.2, 0.08, 0.16]]) {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.frequency.value = hz(midi) * ratio;
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(level * gain, t + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, t + ring * life);
      osc.connect(env);
      env.connect(out);
      env.connect(hall);
      osc.start(t);
      osc.stop(t + ring * life + 0.05);
    }
  }

  function noise(at: number, seconds: number, from: number, to: number, level: number, q = 1) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const d = buffer.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, t);
    filter.frequency.exponentialRampToValueAtTime(to, t + seconds);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + seconds * 0.25);
    env.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
    src.connect(filter).connect(env).connect(out);
    src.start(t);
  }

  /** Painted wood on painted wood. */
  function clack(at = 0, pitch = 1, level = 0.3) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    for (const [f, g, life] of [[620, 1, 0.06], [1480, 0.5, 0.035]]) {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * pitch, t);
      osc.frequency.exponentialRampToValueAtTime(f * pitch * 0.7, t + life);
      env.gain.setValueAtTime(level * g, t);
      env.gain.exponentialRampToValueAtTime(0.0001, t + life);
      osc.connect(env);
      env.connect(out);
      env.connect(hall);
      osc.start(t);
      osc.stop(t + life + 0.02);
    }
  }

  return {
    wake,
    clack,
    mute(on: boolean) {
      muted = on;
      if (ctx) out.gain.setTargetAtTime(on ? 0 : 0.7, ctx.currentTime, 0.03);
    },
    ribbon: () => noise(0, 0.5, 900, 5200, 0.22, 0.8),
    lid() {
      noise(0, 0.35, 400, 2400, 0.35, 0.7);
      [67, 71, 74, 79, 83, 86, 91].forEach((n, i) => chime(n, 0.05 + i * 0.055, 0.11, 2));
    },
    /** Each group found adds a chord a step higher than the last. */
    solved(count: number) {
      const chord = [[67, 71, 74], [69, 72, 76], [71, 74, 79], [74, 79, 83]][count - 1];
      chord.forEach((n, i) => chime(n, i * 0.09, 0.2, 2));
    },
    wrong() {
      clack(0, 0.55, 0.3);
      clack(0.09, 0.45, 0.3);
    },
    carol() {
      let beat = 0;
      for (const [note, beats] of [...LETTERS, ...REST]) {
        chime(note, beat * BEAT, 0.26, 0.9 + beats * 0.6);
        beat += beats;
      }
      for (const [at, low, mid] of BASS) {
        chime(low, at * BEAT, 0.16, 1.8);
        chime(mid, at * BEAT, 0.09, 1.4);
      }
      [79, 83, 86, 91, 95].forEach((n, i) => chime(n, LAST_BEAT * BEAT + 0.1 + i * 0.07, 0.1, 2.6));
    },
  };
}
