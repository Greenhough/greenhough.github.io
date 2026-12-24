// Every sound on the page, made in the browser. Nothing is recorded, and the
// tunes are the page's own.
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

export function createSound() {
  let ctx: AudioContext | null = null;
  let out: GainNode, hall: ConvolverNode, noise: AudioBuffer;
  let wind: GainNode, dread: GainNode, dreadTone: BiquadFilterNode;
  let muted = false;
  let gloom = 0.4;

  /** Browsers only allow this from inside a click or a tap. */
  function wake() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return;
    }
    try {
      ctx = new AudioContext();
    } catch {
      return;
    }
    out = ctx.createGain();
    out.gain.value = muted ? 0 : 0.8;
    const limit = ctx.createDynamicsCompressor();
    out.connect(limit).connect(ctx.destination);
    const length = Math.round(ctx.sampleRate * 4.2);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = impulse.getChannelData(c);
      let low = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        low += ((Math.random() * 2 - 1) - low) * (0.75 - 0.62 * t);
        d[i] = low * (1 - t) ** 2.8;
      }
    }
    hall = ctx.createConvolver();
    hall.buffer = impulse;
    const wet = ctx.createGain();
    wet.gain.value = 0.55;
    hall.connect(wet).connect(out);
    noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    // Wind over the crag.
    wind = ctx.createGain();
    wind.gain.value = 0.02;
    const src = hiss();
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 340;
    f.Q.value = 0.7;
    const sway = ctx.createOscillator(), depth = ctx.createGain();
    sway.frequency.value = 0.07;
    depth.gain.value = 170;
    sway.connect(depth).connect(f.frequency);
    sway.start();
    src.connect(f).connect(wind).connect(out);
    src.start();

    // And under it, something that gets louder as he wins.
    dread = ctx.createGain();
    dread.gain.value = 0;
    dreadTone = ctx.createBiquadFilter();
    dreadTone.type = 'lowpass';
    dreadTone.frequency.value = 160;
    for (const [n, det] of [[26, 0], [26, 9], [33, -6], [38, 5]] as const) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.value = hz(n);
      o.detune.value = det;
      g.gain.value = 0.16;
      o.connect(g).connect(dreadTone);
      o.start();
    }
    dreadTone.connect(dread).connect(out);
    mood(gloom);
  }
  function hiss() {
    const s = ctx!.createBufferSource();
    s.buffer = noise;
    return s;
  }
  function mood(shadow: number) {
    gloom = shadow;
    if (!ctx) return;
    dread.gain.setTargetAtTime(0.02 + 0.13 * shadow ** 1.6, ctx.currentTime, 1.5);
    dreadTone.frequency.setTargetAtTime(110 + 190 * shadow, ctx.currentTime, 1.5);
  }

  /** A low drum in a big place. */
  function drum(at = 0, level = 0.7, pitch = 58) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(pitch * 2.1, t);
    o.frequency.exponentialRampToValueAtTime(pitch * 0.72, t + 0.22);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    o.connect(g);
    g.connect(out);
    g.connect(hall);
    o.start(t);
    o.stop(t + 1);
    burst(at, 0.09, level * 0.3, 420, 'lowpass');
  }
  function burst(at: number, long: number, level: number, freq: number, type: BiquadFilterType, to = freq, q = 0.8) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const s = hiss(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + long);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(level, t + Math.min(0.02, long * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t + long);
    s.connect(f).connect(g);
    g.connect(out);
    g.connect(hall);
    s.start(t, Math.random() * 1.5);
    s.stop(t + long + 0.05);
  }
  /** A war horn: brass opens up as it gets louder. */
  function horn(midi: number, at = 0, long = 1, level = 0.16, bright = 1) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'lowpass';
    f.Q.value = 1.2;
    const base = hz(midi);
    f.frequency.setValueAtTime(base * 1.1, t);
    f.frequency.linearRampToValueAtTime(base * (2.5 + 3 * bright), t + Math.min(0.22, long * 0.4));
    f.frequency.linearRampToValueAtTime(base * 1.4, t + long + 0.25);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(level, t + 0.07);
    g.gain.setValueAtTime(level * 0.86, t + long * 0.75);
    g.gain.exponentialRampToValueAtTime(0.0001, t + long + 0.35);
    for (const det of [-7, 0, 6]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(base * 0.975, t);
      o.frequency.exponentialRampToValueAtTime(base, t + 0.09);
      o.detune.value = det;
      o.connect(f);
      o.start(t);
      o.stop(t + long + 0.4);
    }
    f.connect(g);
    g.connect(out);
    g.connect(hall);
  }
  /** Voices, far off. */
  function choir(notes: number[], at = 0, long = 4, level = 0.05) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    for (const n of notes) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(level, t + long * 0.35);
      g.gain.linearRampToValueAtTime(0.0001, t + long);
      for (const [freq, q, k] of [[620, 6, 1], [1080, 8, 0.6], [2500, 9, 0.18]]) {
        const f = ctx.createBiquadFilter(), v = ctx.createGain();
        f.type = 'bandpass';
        f.frequency.value = freq;
        f.Q.value = q;
        v.gain.value = k * 3;
        for (const det of [-11, 4, 12]) {
          const o = ctx.createOscillator();
          o.type = 'sawtooth';
          o.frequency.value = hz(n);
          o.detune.value = det + Math.random() * 5;
          o.connect(f);
          o.start(t);
          o.stop(t + long + 0.1);
        }
        f.connect(v).connect(g);
      }
      g.connect(hall);
      g.connect(out);
    }
  }
  /** Gold, struck. */
  function ring(midi: number, at = 0, level = 0.1, life = 3) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    for (const [r, k, l] of [[1, 1, 1], [2.76, 0.5, 0.6], [5.4, 0.25, 0.35], [8.93, 0.12, 0.2]]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = hz(midi) * r;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(level * k, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + life * l);
      o.connect(g);
      g.connect(out);
      g.connect(hall);
      o.start(t);
      o.stop(t + life * l + 0.05);
    }
  }

  return {
    wake,
    mood,
    get muted() {
      return muted;
    },
    mute(on: boolean) {
      muted = on;
      if (ctx) out.gain.setTargetAtTime(on ? 0 : 0.8, ctx.currentTime, 0.05);
    },
    pick: () => burst(0, 0.07, 0.10, 1900, 'bandpass', 900, 3),
    slide: (long: number) => burst(0, long, 0.07, 500, 'bandpass', 800, 1.2),
    land(weight: number) {
      drum(0, 0.22 + 0.3 * weight, 88 - 30 * weight);
      burst(0, 0.05, 0.16, 2400, 'bandpass', 700, 1.4);
    },
    take(dark: boolean) {
      drum(0, 0.8, 52);
      burst(0.02, 1.7, 0.2, dark ? 1500 : 3800, 'bandpass', dark ? 160 : 700, 0.7);
      if (!dark) choir([62, 65], 0.1, 2.2, 0.028);
    },
    check() {
      [0, 0.32, 0.64].forEach((t, i) => drum(t, 0.55 + 0.12 * i, 46));
    },
    /** The West's call, and Mordor's answer to it. */
    call() {
      horn(50, 0, 0.5, 0.13);
      horn(57, 0.52, 0.32, 0.14);
      horn(62, 0.86, 1.7, 0.17, 1.2);
      horn(50, 0.86, 1.7, 0.10);
      drum(0.86, 0.6, 50);
    },
    menace() {
      horn(38, 0, 1.7, 0.2, 0.5);
      horn(39, 0.25, 1.5, 0.12, 0.5);
      drum(0, 0.8, 42);
      drum(0.75, 0.6, 42);
    },
    whisper() {
      ring(81, 0, 0.09, 4);
      ring(88, 0.09, 0.045, 3.5);
      choir([57, 58], 0.05, 3.2, 0.022);
    },
    wear() {
      burst(0, 2.6, 0.22, 200, 'bandpass', 2600, 2);
      ring(76, 0, 0.12, 5);
      choir([49, 50, 56], 0, 3.6, 0.04);
    },
    road: (rank: number) => ring(74 + [0, 0, 3, 5, 7, 8, 10, 12][rank], 0, 0.06, 2.6),
    fire() {
      burst(0, 5, 0.6, 70, 'lowpass', 700);
      burst(1.1, 5.5, 0.35, 2600, 'lowpass', 90);
      for (let i = 0; i < 9; i++) drum(1.1 + i * 0.21 + Math.random() * 0.06, 0.95 - i * 0.07, 36 + Math.random() * 10);
    },
    victory(at = 0) {
      // Up out of D minor and into the light.
      const n: [number, number, number][] = [[50, 0, 0.55], [57, 0.6, 0.28], [62, 0.92, 0.9], [60, 1.9, 0.4], [62, 2.35, 0.4], [66, 2.8, 1.5], [64, 4.4, 0.4], [66, 4.85, 0.4], [69, 5.3, 2.8]];
      for (const [m, t, l] of n) {
        horn(m, at + t, l, 0.13, 1.1);
        horn(m - 12, at + t, l, 0.07);
      }
      choir([50, 57, 62, 66], at + 2.7, 5.5, 0.045);
      choir([54, 62, 69, 74], at + 5.2, 5.5, 0.05);
      for (const t of [0, 0.92, 2.8, 5.3]) drum(at + t, 0.6, 50);
    },
    defeat() {
      for (const [m, t, l] of [[50, 0, 1], [49, 1.1, 1], [45, 2.2, 1.2], [38, 3.5, 3.4]] as const) horn(m, t, l, 0.18, 0.35);
      choir([38, 44, 45, 50], 2, 7, 0.06);
      [0, 1.1, 2.2, 3.5, 4.1, 4.7].forEach((t) => drum(t, 0.85, 40));
    },
  };
}
export type Sound = ReturnType<typeof createSound>;
