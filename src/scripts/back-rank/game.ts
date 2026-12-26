// Runs the page: whose turn it is, what is on it, and what to tell the stage.
import { MARK, type Mark } from './board';
import { WHITE, BLACK, from, to, promo, isCapture, isCastle, isEp, letter, name, parse, type Move, K } from './chess';
import { Clock, face, type Kept, type Side } from './clock';
import { FIRE, IMMORTAL, ROAD_NOTES, ROSTER } from './lore';
import type { Code } from './men';
import type { Placing, Stage } from './scene';
import { createSound } from './sound';
import { canWin, cap, choices, into, nameOf, out, pgn, replay, takesDraw, tell, type War } from './war';
import type { Answer, Ask, Level } from './worker';

type Mode = 'sauron' | 'two' | 'tale';
const FOES = ['Grishnákh', 'the Witch-king', 'Sauron'];
const NO_DRAW = ['Grishnákh laughs at that. Play on.', 'The Witch-king does not do draws. Not from here. Play on.', 'Sauron does not answer, which is a no. Play on.'];
const TINT: Record<string, string> = { c1: '#7d838a', f1: '#e6dfd0', c8: '#57525a' };
const SAVE = 'back-rank';
// The solid ones for both sides, and never as emoji.
const GLYPH: Record<string, string> = { p: '♟\uFE0E', n: '♞\uFE0E', b: '♝\uFE0E', r: '♜\uFE0E', q: '♛\uFE0E', k: '♚\uFE0E' };

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const all = <T extends HTMLElement = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** With no 3D to talk to, everything asked of it is already done. */
const nobody = () => new Proxy({}, { get: (_, k) => (k === 'then' ? undefined : k === 'view' ? 'play' : () => Promise.resolve()) }) as Stage;

export async function start(flat: boolean) {
  const page = document.body;
  const herald = $('.herald');
  const sheet = $('.sheet');
  const sound = createSound();
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stage: Stage = nobody();

  let mode: Mode = 'sauron';
  let level: Level = 1;
  let line: Move[] = [];
  let bearer = -1;
  let wornAt = -1;
  let war: War = replay([], -1, -1);
  let chosen = -1;
  let busy = true;
  let turnId = 0; // goes up when a game is left, so nothing old can speak
  let counsel: Move = 0;
  let toldEye = false;
  let offered = -1;
  let clock: Clock | null = null;
  let parleyAt = -1; // one offer of a draw a turn

  // ---------------------------------------------------------------- Sauron

  const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
  const asked = new Map<number, (a: Answer) => void>();
  let asks = 0;
  worker.onmessage = ({ data }: MessageEvent<Answer>) => {
    asked.get(data.id)?.(data);
    asked.delete(data.id);
  };
  type Bare<T> = T extends unknown ? Omit<T, 'id'> : never;
  const ask = (q: Bare<Ask>) =>
    new Promise<Answer>((done) => {
      asked.set(++asks, done);
      worker.postMessage({ ...q, id: asks });
    });

  // ---------------------------------------------------------------- words

  let saying = 0;
  function say(text: string) {
    const mine = ++saying;
    if (herald.textContent === text) return;
    herald.classList.add('off');
    setTimeout(() => {
      if (mine !== saying) return;
      herald.textContent = text;
      herald.classList.remove('off');
    }, herald.textContent ? 170 : 0);
  }
  const stageIs = (s: string) => {
    page.dataset.stage = s;
    for (const el of all('[data-when]')) el.hidden = !el.dataset.when!.split(' ').includes(s);
  };
  const place = (i: number) => name(into(i));
  const you = () => (mode === 'two' ? war.board.turn === WHITE || war.board.turn === BLACK : war.board.turn === WHITE);

  const squares = all<HTMLButtonElement>('.squares button');
  const codeOf = (piece: number, home: number): Code => (home === parse('h8') && letter(piece) === 'r' ? 'e' : (letter(piece) as Code));

  function placings(w: War): Placing[] {
    return w.men.filter((s) => s.sq >= 0).map((s) => ({ id: s.home, code: codeOf(s.piece, s.home), sq: out(s.sq), tint: TINT[name(s.home)] }));
  }
  function draw() {
    const marks = new Map<number, Mark>();
    const last = line[line.length - 1];
    if (last && !(mode === 'tale')) {
      marks.set(out(from(last)), MARK.last);
      marks.set(out(to(last)), MARK.last);
    }
    if (war.board.inCheck()) marks.set(out(war.board.kings[war.board.turn >> 3]), MARK.check);
    if (counsel) {
      marks.set(out(from(counsel)), MARK.counsel);
      marks.set(out(to(counsel)), MARK.counsel);
    }
    const mine: number[] = [];
    const targets: number[] = [];
    if (!busy && you() && !war.end) {
      const moves = choices(war);
      for (const m of moves) mine.push(out(from(m)));
      if (chosen >= 0) {
        marks.set(chosen, MARK.chosen);
        for (const m of moves) {
          if (out(from(m)) !== chosen) continue;
          targets.push(out(to(m)));
          marks.set(out(to(m)), isCapture(m) ? MARK.take : MARK.go);
        }
      }
    }
    if (cursor >= 0 && !marks.has(cursor)) marks.set(cursor, MARK.cursor);
    stage.marks(marks);
    stage.want([...targets, ...(chosen >= 0 ? [chosen] : []), ...mine]);
    stage.lift(chosen >= 0 ? chosen : null);
    canvas.classList.toggle('ready', !busy && you());

    squares.forEach((b, i) => {
      const s = war.men.find((x) => x.sq === into(i));
      const who = s ? `, ${nameOf(s)}, ${s.piece & 8 ? 'black' : 'white'} ${KINDS[letter(s.piece).toUpperCase()]}` : '';
      b.setAttribute('aria-label', place(i) + who + (targets.includes(i) ? ', can move here' : ''));
      b.textContent = s ? GLYPH[letter(s.piece).toLowerCase()] : '';
      b.dataset.mark = String(marks.get(i) ?? '');
      b.classList.toggle('dark', !!(s && s.piece & 8));
      b.classList.toggle('ring', !!(s && s.sq === war.ring && mode === 'sauron'));
    });

    // The scoresheet.
    const rows: string[] = [];
    for (let i = 0; i < war.san.length; i += 2) rows.push(`<li><span>${war.san[i]}</span> <span>${war.san[i + 1] ?? ''}</span></li>`);
    sheet.innerHTML = rows.join('');
    sheet.scrollTop = sheet.scrollHeight;

    const back = $<HTMLButtonElement>('[data-do="back"]'), ringer = $<HTMLButtonElement>('[data-do="wear"]'), adv = $<HTMLButtonElement>('[data-do="counsel"]');
    back.disabled = busy || line.length === 0;
    const mine_ = !busy && you() && !war.end;
    $<HTMLButtonElement>('[data-do="resign"]').disabled = !mine_;
    $<HTMLButtonElement>('[data-do="draw"]').disabled = !mine_ || parleyAt === line.length;
    tick();
    ringer.hidden = war.lostAt >= 0;
    ringer.disabled = busy || wornAt >= 0 || war.board.turn !== WHITE || war.ring < 0 || !!war.end;
    adv.disabled = busy || war.board.turn !== WHITE || !!war.end;
  }
  const KINDS: Record<string, string> = { P: 'pawn', N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };
  const who = (s: War['men'][number]) => `${cap(nameOf(s))}, ${KINDS[letter(s.piece).toUpperCase()]}`;
  const gloom = (score: number) => stage.shadow(score >= 0 ? 0.45 - 0.45 * Math.tanh(score / 520) : 0.45 + 0.5 * Math.tanh(-score / 520));

  // ---------------------------------------------------------------- the clock

  const faces = all('.clocks > div');
  function tick() {
    if (!clock) return;
    faces.forEach((el) => {
      const side = +el.dataset.side! as Side;
      const ms = clock!.time(side), text = face(ms), b = el.querySelector('b')!;
      if (b.textContent !== text) b.textContent = text;
      el.classList.toggle('on', !war.end && war.board.turn >> 3 === side);
      el.classList.toggle('low', ms < 10_000);
    });
  }
  function wind(c: Clock | null) {
    clock = c;
    page.toggleAttribute('data-clock', !!c);
    for (const el of faces) el.querySelector('span')!.textContent = mode === 'two' ? (el.dataset.side === '0' ? 'The West' : 'The East') : el.dataset.side === '0' ? 'You' : cap(FOES[level]);
    tick();
  }
  /** The board is somebody's again, and so is the time. */
  function ready() {
    busy = false;
    clock?.start((war.board.turn >> 3) as Side);
    draw();
  }
  /** Whether whoever is to move has run out. If they have, that is the end of it. */
  function fell() {
    if (!clock || clock.running === -1 || clock.time(clock.running) > 0) return false;
    const late = clock.running;
    if (!canWin(war.board, late ? WHITE : BLACK)) conclude('spent');
    else conclude(late ? 'west' : 'east', 'time');
    return true;
  }
  setInterval(() => {
    if (!fell()) tick();
  }, 100);
  /** It ends without a move: by hand, by agreement, or by the clock. */
  function conclude(end: War['end'], how?: War['how']) {
    turnId++;
    clock?.stop();
    for (const d of all<HTMLDialogElement>('dialog[open]')) d.close();
    chosen = -1;
    counsel = 0;
    if (war.worn) stage.unwear();
    war = { ...war, end, how };
    return finish();
  }

  // ---------------------------------------------------------------- saving

  const save = () => {
    try {
      if (mode === 'tale') return;
      if (war.end || !line.length) localStorage.removeItem(SAVE);
      else localStorage.setItem(SAVE, JSON.stringify({ mode, level, line, bearer, wornAt, clock }));
    } catch { /* private window: the game just is not kept */ }
  };
  /** Leaving in the middle of a think does not give the time back. */
  const keep = () => {
    if (page.dataset.stage === 'play' && line.length) save();
  };
  addEventListener('pagehide', keep);
  const saved = (): { mode: Mode; level: Level; line: Move[]; bearer: number; wornAt: number; clock?: Kept | null } | null => {
    try {
      const s = JSON.parse(localStorage.getItem(SAVE) ?? 'null');
      if (!s) return null;
      const w = replay(s.line, s.bearer, s.wornAt);
      return w.end ? null : s;
    } catch {
      return null;
    }
  };

  // ---------------------------------------------------------------- moving

  async function play(m: Move, note?: string) {
    if (fell()) return;
    clock?.press((war.board.turn >> 3) as Side);
    const id = turnId;
    busy = true;
    hovered(-1);
    chosen = -1;
    counsel = 0;
    const was = war;
    line = [...line, m];
    war = replay(line, bearer, wornAt);
    const side = was.board.turn;
    const hit = isCapture(m) ? out(isEp(m) ? to(m) + (side ? 16 : -16) : to(m)) : -1;
    const man = was.men.find((s) => s.sq === from(m))!;
    const lost = war.lostAt === line.length - 1;
    const burning = war.end === 'fire';

    let words = note ?? tell(was, m);
    const secret = mode === 'two' && !was.known;
    if (burning) words = `${nameOf(man)} is at the edge of the fire.`;
    else if (lost) words = `${nameOf(was.men.find((s) => s.home === bearer)!)} had the Ring. Now Sauron has it.${mode === 'sauron' ? ' He is thinking harder.' : ''}`;
    else if (war.ring === to(m) && war.ring !== was.ring && !isCapture(m) && !secret && mode !== 'tale') words = ROAD_NOTES[to(m) >> 4]?.(nameOf(man)) ?? words;
    if (war.board.inCheck() && !war.end && !note) words += ' Check.';
    say(words);
    draw();

    const code = codeOf(man.piece, man.home);
    const rook: [number, number] | undefined = isCastle(m) ? (to(m) > from(m) ? [out(to(m) + 1), out(to(m) - 1)] : [out(to(m) - 2), out(to(m) + 1)]) : undefined;
    const now = war.men.find((s) => s.home === man.home)!;
    await stage.move({
      from: out(from(m)), to: out(to(m)), taken: hit, code, rook,
      becomes: promo(m) && !burning ? { id: man.home + 1000, sq: out(to(m)), code: codeOf(now.piece, man.home) } : undefined,
    });
    if (id !== turnId) return;
    if (promo(m) && !burning) stage.arrange(relabel(placings(war)), true);
    if (war.ring >= 0 && mode === 'sauron') stage.carries(out(war.ring), true);
    if (lost) await stage.lost(out(to(m)));
    if (id !== turnId) return;
    if (was.worn && !war.worn) stage.unwear();
    if (war.board.inCheck() && !war.end) sound.check();
    save();
    if (war.end) {
      await finish();
      return;
    }
    if (mode === 'tale') return;
    if (mode === 'two') {
      await wait(calm ? 200 : 550);
      if (id !== turnId) return;
      seat();
      await stage.swing();
      if (id !== turnId) return;
      ready();
      return;
    }
    if (war.board.turn === BLACK) await answer();
    else ready();
  }
  /** With two playing, the board is seen from the side of whoever is to move. */
  let east = false;
  function seat() {
    east = mode === 'two' && war.board.turn === BLACK;
    stage.seat(east);
    $('.squares').classList.toggle('east', east);
  }

  // Somebody promoted is a new figure on the stage, so they go by a new number.
  const relabel = (p: Placing[]) => p.map((x) => (war.men.find((s) => s.home === x.id)!.piece & 7) !== 1 && [1, 6].includes(x.id >> 4) ? { ...x, id: x.id + 1000 } : x);

  async function answer() {
    const id = turnId;
    busy = true;
    draw();
    stage.stare(null);
    clock?.start(1);
    const spend = clock?.budget(1) ?? Infinity;
    const t0 = performance.now();
    const strength = Math.min(3, level + (war.lostAt >= 0 ? 1 : 0)) as Level;
    const a = await ask({ kind: 'think', line, level: strength, bearer: war.known ? war.ring : -1, hidden: war.worn ? war.ring : -1, ms: clock ? spend : undefined });
    // Long enough to read what just happened.
    await wait(Math.max(0, Math.min(calm ? 500 : 1150, spend) - (performance.now() - t0)));
    if (id !== turnId) return;
    gloom(a.score);
    await play(a.move);
    if (id !== turnId || war.end) return;
    // On the two easier settings the Eye gives away what it wants.
    if (level < 2) {
      const g = await ask({ kind: 'gaze', line });
      if (id !== turnId || busy) return;
      stage.stare(g.at >= 0 ? out(g.at) : null);
      const prey = g.at >= 0 && war.men.find((s) => s.sq === g.at);
      if (prey && !toldEye && (prey.piece & 7) !== K) {
        toldEye = true;
        say(`${herald.textContent} The Eye is on ${nameOf(prey)}, which means he can take something there.`);
      }
    }
  }

  async function press(i: number) {
    sound.wake();
    if (page.dataset.stage === 'choose') {
      const s = war.men.find((x) => x.sq === into(i));
      if (s && s.sq >> 4 === 1) offer(i);
      return;
    }
    if (busy || !you() || war.end || i < 0) {
      if (i < 0 && chosen >= 0) {
        chosen = -1;
        draw();
      }
      return;
    }
    const moves = choices(war);
    const go = moves.filter((m) => out(from(m)) === chosen && out(to(m)) === i);
    if (go.length) {
      let m = go[0];
      if (go.length > 1 && war.ring !== from(m)) {
        const id = turnId;
        const k = await promotion();
        if (!k || id !== turnId) return;
        m = go.find((x) => promo(x) === k)!;
      }
      play(m);
      return;
    }
    const mine = moves.some((m) => out(from(m)) === i);
    const s = war.men.find((x) => x.sq === into(i));
    if (mine && i !== chosen) {
      chosen = i;
      sound.pick();
      say(who(s!) + '.');
    } else {
      if (s && !mine) say(`${who(s)}${(s.piece & 8) === war.board.turn ? ', with nowhere to go' : ''}.`);
      chosen = -1;
    }
    draw();
  }

  function promotion() {
    const d = $<HTMLDialogElement>('.promote');
    return new Promise<number>((done) => {
      d.returnValue = '';
      d.showModal();
      d.addEventListener('close', () => done(+d.returnValue || 0), { once: true });
    });
  }

  /** A question with two answers. Escape is the second one. */
  function parley(text: string, yes: string, no: string) {
    const d = $<HTMLDialogElement>('.parley');
    d.querySelector('p')!.textContent = text;
    const [a, b] = d.querySelectorAll('button');
    a.textContent = yes;
    b.textContent = no;
    return new Promise<boolean>((done) => {
      d.returnValue = '';
      d.showModal();
      d.addEventListener('close', () => done(d.returnValue === 'yes'), { once: true });
    });
  }

  // ---------------------------------------------------------------- beginnings

  function clear() {
    turnId++;
    line = [];
    wornAt = -1;
    bearer = -1;
    chosen = cursor = offered = parleyAt = -1;
    wind(null);
    counsel = 0;
    toldEye = false;
    busy = true;
    war = replay([], -1, -1);
    hovered(-1);
    stage.restore();
    stage.hurry(calm ? 0.5 : 1);
  }
  const people = all<HTMLButtonElement>('.hobbits button');
  function offer(i: number) {
    offered = i;
    stage.offer(i);
    sound.road((i & 7) as number);
    for (const b of people) b.setAttribute('aria-pressed', String(+b.dataset.sq! === i));
    const b = $<HTMLButtonElement>('[data-do="give"]');
    b.disabled = false;
    b.textContent = `Give it to ${ROSTER[into(i)].name.split(' ')[0]}`;
  }
  function begin(m: Mode, l: Level = 1) {
    clear();
    mode = m;
    level = l;
    page.dataset.mode = m;
    seat();
    stage.arrange(placings(war), true);
    stage.shadow(0.4);
    draw();
    stageIs('choose');
    $('.hush').hidden = m !== 'two';
    for (const b of people) b.setAttribute('aria-pressed', 'false');
    const g = $<HTMLButtonElement>('[data-do="give"]');
    g.disabled = true;
    g.textContent = 'Pick somebody';
    stage.show('choose', 1.5);
    $('.choose h2').focus({ preventScroll: true });
  }
  async function give() {
    const id = turnId;
    bearer = into(offered);
    war = replay([], bearer, -1);
    stageIs('handing');
    await stage.give(offered, mode === 'sauron');
    if (id !== turnId) return;
    await wait(calm ? 100 : 500);
    if (id !== turnId) return;
    const [base, inc] = $<HTMLSelectElement>('.pace select').value.split('+').map(Number);
    wind(base ? new Clock(base * 60_000, inc * 1000) : null);
    stageIs('play');
    stage.show('play', 1.3);
    sound.call();
    say(mode === 'two' ? 'Somebody has the Ring. The West moves first.' : `${ROSTER[bearer].name} has the Ring, and only you know it. You are the West. Your move.`);
    await wait(calm ? 100 : 1300);
    if (id !== turnId) return;
    ready();
  }
  function resume() {
    const s = saved();
    if (!s) return;
    clear();
    ({ mode, level, line, bearer, wornAt } = s);
    wind(s.clock ? Clock.from(s.clock) : null);
    page.dataset.mode = mode;
    war = replay(line, bearer, wornAt);
    stage.arrange(relabel(placings(war)), true);
    if (mode === 'sauron') stage.carries(war.ring >= 0 ? out(war.ring) : -1, true);
    if (war.worn) stage.wear(out(war.ring));
    toldEye = true;
    stageIs('play');
    seat();
    stage.show('play', 1.3);
    say('Back where you left it.');
    if (mode === 'sauron' && war.board.turn === BLACK) answer();
    else ready();
  }

  async function tale() {
    clear();
    const id = turnId;
    mode = 'tale';
    page.dataset.mode = 'tale';
    seat();
    stage.arrange(placings(war), true);
    stage.shadow(0.35);
    stageIs('play');
    draw();
    stage.show('play', 1.2);
    paused = false;
    pauseButton();
    say(IMMORTAL[0].note!);
    await rest(5200, id);
    for (const step of IMMORTAL) {
      if (id !== turnId) return;
      const m = war.board.fromSan(step.san)!;
      const words = step === IMMORTAL[0] ? herald.textContent! : step.note ?? herald.textContent!;
      const left = war.men.filter((s) => s.sq >= 0 && !(s.piece & 8)).length;
      stage.shadow(0.3 + (16 - left) * 0.1);
      await play(m, words);
      if (id !== turnId || war.end) return;
      await rest(step.note && step !== IMMORTAL[0] ? (1500 + step.note.length * 48) * (step.hold ?? 1) * 0.85 : 420, id);
    }
  }
  let paused = false;
  async function rest(ms: number, id: number) {
    for (let t = 0; t < ms && id === turnId; t += 100) {
      await wait(100);
      while (paused && id === turnId) await wait(100);
    }
  }
  const pauseButton = () => ($('[data-do="pause"]').textContent = paused ? 'Carry on' : 'Pause');

  // ---------------------------------------------------------------- endings

  async function finish() {
    const id = turnId;
    busy = true;
    draw();
    stageIs('ending');
    hovered(-1);
    const king = war.men.find((s) => (s.piece & 7) === K && !!(s.piece & 8))!;
    const holder = war.ring >= 0 && bearer >= 0 ? ROSTER[bearer].name : '';
    let head = '', text = '';
    const foe = cap(FOES[level]);
    if (war.end === 'fire') {
      const steps = war.line.filter((m, i) => !(i % 2) && replay(line.slice(0, i), bearer, -1).ring === from(m)).length;
      head = 'The Ring is in the fire';
      text = `${FIRE[name(bearer)]} It took ${steps} moves from Bree to Mount Doom.`;
      await stage.destroy(out(war.ring));
    } else if (war.end === 'west') {
      head = war.how === 'resign' ? 'The East resigns' : war.how === 'time' ? 'Out of time' : 'Checkmate';
      text = war.how === 'resign'
        ? 'The West has it, and nobody had to climb the mountain.'
        : war.how === 'time' ? `${mode === 'two' ? 'The East' : foe} ran out of time. The West has it.`
        : mode === 'tale'
        ? 'Kieseritzky had taken a bishop, two rooks, and a queen. Anderssen had taken his time.'
        : mode === 'two' ? 'The West has it.' : `${foe} has no square left to stand on.`;
      if (holder && mode !== 'tale') text += ` ${holder} still has the Ring. Somebody should see to that.`;
      sound.take(true);
      stage.shadow(0.05);
      await wait(calm ? 200 : 900);
      await stage.collapse(out(king.sq));
    } else if (war.end === 'east') {
      head = war.how === 'resign' ? (mode === 'two' ? 'The West resigns' : 'You resigned') : war.how === 'time' ? 'Out of time' : 'The Eye has you';
      text = war.how
        ? `${war.how === 'time' ? `${mode === 'two' ? 'The West' : 'You'} ran out of time. ` : ''}${mode === 'two' ? 'The East has it.' : `${foe} has it.`}${holder ? ` ${holder} had the Ring the whole way.` : ''}`
        : mode === 'two' ? 'Checkmate. The East has it.' : `Checkmate. ${holder ? `${holder} was found in the rubble with the Ring still on them.` : 'He had the Ring, and then he had everything else.'} You can take the last move back. Nobody has to know.`;
      sound.defeat();
      await stage.doom();
    } else {
      head = war.end === 'stalemate' ? 'Stalemate' : 'A draw';
      text = {
        stalemate: 'Nobody can move and nobody is in check. The Ents would call it a sensible outcome.',
        repetition: 'The same position three times. It is walking in circles in the Emyn Muil.',
        fifty: 'Fifty moves with nothing taken and no pawn moved. Even Treebeard is bored.',
        bare: 'There is not enough left on the field to finish it.',
        agreed: mode === 'two' ? 'Both sides shook on it. Everybody goes home.' : `${foe} took it. Everybody goes home, for now.`,
        spent: `${war.board.turn === WHITE ? (mode === 'two' ? 'The West' : 'You') : mode === 'two' ? 'The East' : foe} ran out of time, but there was nothing left on the other side to win with.`,
      }[war.end as string]!;
      await wait(900);
    }
    if (id !== turnId) return;
    if (war.end === 'fire' || war.end === 'west') sound.victory();
    save();
    $('.end h2').textContent = head;
    $('.end p').textContent = text;
    $('[data-do="undo"]').hidden = war.end !== 'east' || !!war.how || mode === 'tale';
    $('[data-do="again"]').textContent = mode === 'tale' ? 'Now you play' : 'Play again';
    $('[data-do="copy"]').textContent = 'Copy the moves';
    stageIs('end');
    $('.end h2').focus({ preventScroll: true });
  }

  // ---------------------------------------------------------------- buttons

  const title = () => {
    keep();
    clear();
    stage.arrange(placings(war), true);
    stage.shadow(0.42);
    page.dataset.mode = '';
    stageIs('title');
    $('[data-do="resume"]').hidden = !saved();
    stage.show('title', 1.4);
    draw();
  };
  const actions: Record<string, (b: HTMLButtonElement) => void> = {
    sauron: (b) => begin('sauron', +b.dataset.level! as Level),
    two: () => begin('two'),
    tale: () => tale(),
    resume,
    give,
    title,
    again: () => (mode === 'tale' ? title() : begin(mode, level)),
    back() {
      if (busy || !line.length) return;
      const n = mode === 'sauron' ? (line.length % 2 ? 1 : 2) : 1;
      line = line.slice(0, Math.max(0, line.length - n));
      clock?.rewind(line.length);
      parleyAt = -1;
      if (wornAt > line.length) wornAt = -1;
      war = replay(line, bearer, wornAt);
      chosen = -1;
      counsel = 0;
      stage.stare(null);
      stage.unwear();
      stage.arrange(relabel(placings(war)));
      if (mode === 'sauron') stage.carries(war.ring >= 0 ? out(war.ring) : -1, true);
      if (mode === 'two') {
        seat();
        stage.swing();
      }
      say('Taken back.');
      ready();
      save();
    },
    undo() {
      stage.restore();
      stage.shadow(0.6);
      stageIs('play');
      stage.show('play', 1.3);
      busy = false;
      actions.back(null!);
    },
    async counsel() {
      if (busy) return;
      const id = turnId;
      busy = true;
      chosen = -1;
      draw();
      say('Gandalf is thinking about it.');
      const a = await ask({ kind: 'counsel', line, bearer: war.ring });
      if (id !== turnId) return;
      busy = false;
      counsel = a.move;
      const man = war.men.find((s) => s.sq === from(a.move))!;
      const n = nameOf(man);
      const into_ = `${isCapture(a.move) ? 'take on' : 'go to'} ${name(to(a.move))}`;
      say(n.startsWith('Gandalf') ? `Gandalf thinks he should ${into_} himself.` : `Gandalf thinks ${n} should ${into_}.`);
      gloom(a.score);
      draw();
    },
    wear() {
      if (busy) return;
      $<HTMLDialogElement>('.wear').showModal();
    },
    async puton() {
      $<HTMLDialogElement>('.wear').close();
      if (fell()) return;
      const id = turnId;
      busy = true;
      clock?.stop();
      chosen = -1;
      wornAt = line.length;
      war = replay(line, bearer, wornAt);
      draw();
      say(`${ROSTER[bearer].name} puts on the Ring.`);
      await stage.wear(out(war.ring));
      if (id !== turnId) return;
      say('Nothing can take them on the next move. Now make yours.');
      ready();
      save();
    },
    async draw() {
      if (busy || war.end || parleyAt === line.length) return;
      if (fell()) return;
      const id = turnId;
      parleyAt = line.length;
      busy = true;
      clock?.stop(); // the answer is on nobody's time
      chosen = -1;
      draw();
      let yes: boolean, no: string;
      if (mode === 'two') {
        const [a, b] = war.board.turn === WHITE ? ['West', 'East'] : ['East', 'West'];
        yes = await parley(`The ${a} offers a draw. It is up to the ${b}.`, 'Take the draw', 'Play on');
        no = `The ${b} would rather play on.`;
      } else {
        say(`${cap(FOES[level])} is thinking about it.`);
        const a = await ask({ kind: 'think', line, level: 2, bearer: war.known ? war.ring : -1, hidden: -1, ms: 700 });
        yes = takesDraw(a.score, line.length);
        no = NO_DRAW[level];
      }
      if (id !== turnId) return;
      if (yes) return void conclude('agreed');
      say(no);
      ready();
    },
    async resign() {
      if (busy || war.end) return;
      const id = turnId, west = war.board.turn === WHITE;
      const yes = await parley(mode === 'two' ? `The ${west ? 'West' : 'East'} resigns, and the ${west ? 'East' : 'West'} wins?` : `Resign, and leave it all to ${FOES[level]}?`, 'Resign', 'Play on');
      if (yes && id === turnId && !fell()) conclude(west ? 'east' : 'west', 'resign');
    },
    above(b) {
      b.setAttribute('aria-pressed', String(!!stage.overhead()));
    },
    sound(b) {
      sound.mute(!sound.muted);
      b.setAttribute('aria-pressed', String(!sound.muted));
      b.textContent = sound.muted ? 'Sound is off' : 'Sound is on';
    },
    pause() {
      paused = !paused;
      pauseButton();
    },
    async copy(b) {
      const text = mode === 'tale' ? pgn(war, 'Anderssen', 'Kieseritzky') : pgn(war, mode === 'two' ? 'The West' : 'You', mode === 'two' ? 'The East' : cap(FOES[level]), clock);
      try {
        await navigator.clipboard.writeText(text);
        b.textContent = 'Copied';
      } catch {
        b.textContent = 'Could not copy';
      }
    },
  };
  page.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-do]');
    if (!b || b.disabled) return;
    sound.wake();
    actions[b.dataset.do!]?.(b);
  });
  for (const b of people) {
    b.addEventListener('click', () => offer(+b.dataset.sq!));
  }

  // The board, for anyone on a keyboard or a screen reader.
  let cursor = -1;
  squares.forEach((b, i) => {
    b.addEventListener('focus', () => {
      cursor = b.matches(':focus-visible') ? i : -1;
      draw();
    });
    b.addEventListener('blur', () => {
      cursor = -1;
      draw();
    });
    b.addEventListener('click', () => press(i));
    b.addEventListener('keydown', (e) => {
      const d0 = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: 8, ArrowDown: -8 } as Record<string, number>)[e.key];
      if (!d0) return;
      e.preventDefault();
      const d = east ? -d0 : d0;
      if (Math.abs(d) === 1 && i >> 3 !== (i + d) >> 3) return;
      const next = squares[i + d];
      if (!next) return;
      b.tabIndex = -1;
      next.tabIndex = 0;
      next.focus();
    });
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chosen >= 0) {
      chosen = -1;
      draw();
    }
  });

  // ---------------------------------------------------------------- go

  const canvas = $<HTMLCanvasElement>('#field');
  const label = $('.who');
  function hovered(i: number, x = 0, y = 0) {
    const s = i >= 0 && page.dataset.stage === 'play' ? war.men.find((m) => m.sq === into(i)) : undefined;
    label.hidden = !s;
    if (!s) return;
    label.textContent = who(s);
    label.style.transform = `translate(${Math.min(x + 16, innerWidth - 230)}px, ${y + 20}px)`;
  }
  if (!flat) {
    try {
      const { createScene } = await import('./scene');
      await document.fonts.load('60px "Rank Uncial"');
      const bar = $('.loading i');
      stage = await createScene({
        canvas, sound, calm,
        men: canvas.dataset.men!,
        progress: (f) => (bar.style.transform = `scaleX(${f})`),
        onSquare: press,
        onHover(i, x, y) {
          hovered(i, x, y);
          const s = i >= 0 ? war.men.find((x) => x.sq === into(i)) : undefined;
          const live = page.dataset.stage === 'choose' ? !!s && s.sq >> 4 === 1 : !busy && you() && !!s && (s.piece & 8) === war.board.turn;
          stage.seen(live ? i : -1);
          canvas.classList.toggle('point', live || (chosen >= 0 && choices(war).some((m) => out(from(m)) === chosen && out(to(m)) === i)));
        },
      });
    } catch (err) {
      console.error(err);
      flat = true;
      document.documentElement.classList.remove('three');
    }
  }
  title();
  stage.curtain(true, 2600);
  page.classList.add('up');

  if (new URLSearchParams(location.search).has('probe')) {
    Object.assign(window, { rank: { stage, press: (n: string) => press(out(parse(n))), actions, state: () => ({ clock: clock?.toJSON(), busy, war, line, mode, level, herald: herald.textContent, stage: page.dataset.stage }), set(l: string[], b: string, m: Mode = 'sauron', worn = -1) {
      const w = replay([], -1, -1).board;
      const moves = l.map((s) => { const x = w.fromSan(s)!; w.make(x); return x; });
      localStorage.setItem(SAVE, JSON.stringify({ mode: m, level: 1, line: moves, bearer: parse(b), wornAt: worn }));
      resume();
    } } });
  }
}
