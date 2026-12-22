import { Suspense, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Canvas } from '@react-three/fiber';
import { Scene } from './Scene';
import { turntable } from './clock';
import { ensureFonts, loadImage } from './covers';
import { hush, speak } from './voice';
import { hear, onSound, setSound, soundOn, soundPlace, soundRecord } from './sound';
import { captionFor, type OnPoint, type Pointed } from './pointing';
import Bones from '../bones/Bones';
import { MEDITATION } from '../../data/meditation';
import type {
  ShelfBoardGame,
  ShelfPin,
  ShelfPlace,
  ShelfPost,
  ShelfProject,
  ShelfRecord,
  ShelfSection,
  ShelfState,
} from './types';

/**
 * The Shelf island.
 *
 * This is the only component on the site that ships JavaScript. Everything the
 * Shelf shows also exists as ordinary HTML underneath it, which is what the
 * crawlers, reduced-motion visitors and browsers without WebGL get instead.
 */

interface Props {
  sections: ShelfSection[];
  /** The latest Post, shown on the sheet of paper on the Desk. */
  post?: ShelfPost | null;
  /** The records in the Console, in the order they are flipped through. */
  records?: ShelfRecord[];
  /** The Board games stacked in the Console, top first. */
  boardGames?: ShelfBoardGame[];
  /** Evan's other sites, on the Pinboard. */
  pins?: ShelfPin[];
  /** Slug to open in Inspecting, when the visitor landed on /box/{slug}. */
  initialSlug?: string | null;
  /** Where the camera starts, when the visitor landed on /work or /writing. */
  initialPlace?: ShelfPlace;
}

/** Matches the failsafe in the inline script in index.astro. */
const LIVE_CLASS = 'shelf-live';
/** How long the Bust's last words stay up after he finishes, then how long they take to fade. */
const SUBTITLE_HOLD_MS = 1800;
const SUBTITLE_FADE_MS = 900;
/** How long a name stays up after the pointer leaves what it names. */
const LINGER_MS = 220;

// These are passed to <Canvas> and must keep their identity between renders.
// Fresh object literals make react-three-fiber reconfigure the renderer on
// every render, which showed up as the scene initialising twice and a Box page
// coming up blank.
const RESIZE = { debounce: 0, scroll: false } as const;
// The near plane is 0.2, not three.js's 0.1. Nothing is ever closer than the
// Laptop View's 0.4, and depth precision goes with the near plane: doubling
// it halves the fighting between the room and the things laid a millimetre
// proud of it (the Sheet, the games' art), on phones with 16-bit depth.
const CAMERA = { position: [0, 0, 4.4] as [number, number, number], fov: 42, near: 0.2, far: 200 };

function isPhone() {
  return typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches;
}

/** Which place each URL is. The inverse of placeUrl below. */
function placeFor(pathname: string): ShelfPlace {
  if (pathname === '/writing') return 'desk';
  if (pathname === '/music') return 'console';
  if (pathname === '/play') return 'laptop';
  return 'shelf';
}

function placeUrl(place: ShelfPlace): string {
  if (place === 'desk') return '/writing';
  if (place === 'console') return '/music';
  if (place === 'laptop') return '/play';
  return '/work';
}

// Stable when a page passes none, for the same reason as RESIZE and CAMERA.
const NO_RECORDS: ShelfRecord[] = [];
const NO_GAMES: ShelfBoardGame[] = [];
const NO_PINS: ShelfPin[] = [];

export default function Shelf({
  sections,
  post = null,
  records = NO_RECORDS,
  boardGames = NO_GAMES,
  pins = NO_PINS,
  initialSlug = null,
  initialPlace = 'shelf',
}: Props) {
  const ordered = useMemo(
    () => sections.flatMap((s) => s.projects),
    [sections]
  );

  const [state, setState] = useState<ShelfState>(initialSlug ? 'inspecting' : 'browsing');
  // Nothing is picked until the visitor picks it. Landing with the first Box
  // already slid out made the room read as a page about that one project.
  const [focusedSlug, setFocusedSlug] = useState<string | null>(initialSlug);
  const [place, setPlace] = useState<ShelfPlace>(initialPlace);
  const [hovering, setHovering] = useState(false);
  // What the mouse is on, which the HUD names while it is there. Kept apart
  // from focusedSlug, which is a Box chosen on purpose (a tap, an arrow key):
  // a Box only pointed at goes back in when the pointer leaves it.
  const [pointed, setPointed] = useState<Pointed | null>(null);
  const leaving = useRef<number | undefined>(undefined);
  // The Bust has been clicked: he says his line and it shows as a subtitle,
  // which fades ('parting') once he is done. It goes at once if anything else
  // is picked. Pointing at a Box is not picking it: the Box still slides out,
  // but he finishes his line and the subtitle keeps the HUD until he does.
  // If the sound cannot play, the words simply stay up.
  const [musing, setMusing] = useState<false | 'on' | 'parting'>(false);
  const parting = useRef<number | undefined>(undefined);
  // Which record is out of the row, and whether it is on the player. Nothing
  // is asked of YouTube until a record is put on: see docs/adr/0005.
  const [recordIndex, setRecordIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const record = records[recordIndex] ?? null;
  // Read once, at mount. This island is client:only, so there is no server
  // render to disagree with.
  const [phone] = useState(() => isPhone());
  // The lettering and the covers' art, asked for while the room is still
  // loading rather than once it has: the lamps wait for both (clock.ts).
  useEffect(() => {
    void ensureFonts();
    for (const { art } of ordered) if (art) void loadImage(phone ? art.small : art.large);
  }, [ordered, phone]);
  const dpr = useMemo<[number, number]>(() => [1, phone ? 1.5 : 2], [phone]);

  // The Room's sound: off until the switch in the nav is clicked. See sound.ts.
  const sounding = useSyncExternalStore(onSound, soundOn, () => false);
  // Where the camera stands is where the listener stands.
  useEffect(() => soundPlace(place), [place]);
  // The stylus going down.
  useEffect(() => soundRecord(playing), [playing]);
  // The Sheet standing up, a moment after the camera sets off for the Desk.
  useEffect(() => {
    if (place !== 'desk') return;
    const timer = window.setTimeout(() => hear('paper'), 650);
    return () => window.clearTimeout(timer);
  }, [place]);

  useEffect(() => {
    document.documentElement.classList.add(LIVE_CLASS);
    return () => document.documentElement.classList.remove(LIVE_CLASS);
  }, []);

  const browsingShelf = place === 'shelf' && state === 'browsing';
  /** The Box that is out: the one under the pointer, or else the one picked. */
  const previewed = browsingShelf && pointed?.startsWith('box:') ? pointed.slice(4) : null;
  const outSlug = previewed ?? focusedSlug;
  const focused: ShelfProject | null = ordered.find((p) => p.slug === outSlug) ?? null;

  // A Box sliding out as it is pointed at.
  useEffect(() => {
    if (outSlug && state === 'browsing') hear('slide');
  }, [outSlug]);

  /** Every state is a URL: / is Browsing, /box/{slug} is Inspecting. */
  const pushUrl = useCallback((url: string) => {
    if (window.location.pathname !== url) window.history.pushState({}, '', url);
  }, []);

  const browse = useCallback(() => {
    if (state !== 'browsing') hear('back');
    setState('browsing');
    setPlace('shelf');
    pushUrl('/');
  }, [pushUrl, state]);

  /**
   * The navigation moves the camera instead of loading a page.
   *
   * The links keep real hrefs, so without JavaScript they are ordinary links
   * to ordinary pages, and both of those pages carry the room as an overlay —
   * so a reload lands back where it was. Every view is a URL, which is what
   * docs/adr/0001 asked of every other state. See docs/adr/0005.
   */
  const goTo = useCallback(
    (next: ShelfPlace) => {
      setPlace(next);
      setState('browsing');
      pushUrl(placeUrl(next));
    },
    [pushUrl]
  );

  const flipRecord = useCallback(
    (by = 1) => {
      if (records.length === 0) return;
      hear('flip');
      setRecordIndex((i) => (i + by + records.length) % records.length);
    },
    [records.length]
  );
  const togglePlay = useCallback(() => setPlaying((on) => !on), []);
  const visitConsole = useCallback(() => goTo('console'), [goTo]);
  const visitLaptop = useCallback(() => goTo('laptop'), [goTo]);
  const openGames = useCallback(() => {
    window.location.href = '/board-games';
  }, []);
  /** Stop him mid-sentence and take the subtitle down. */
  const quiet = useCallback(() => {
    window.clearTimeout(parting.current);
    hush();
    setMusing(false);
  }, []);
  /**
   * The Bust is dressing that answers: he says the Meditation aloud, with the
   * words as a subtitle. Clicking him again while he speaks stops him.
   */
  const bust = useCallback(() => {
    setFocusedSlug(null);
    if (musing === 'on') {
      quiet();
      return;
    }
    window.clearTimeout(parting.current);
    setMusing('on');
    speak(MEDITATION.audio, (spoke) => {
      if (!spoke) return;
      // Let the last words sit a moment, then fade them.
      parting.current = window.setTimeout(() => {
        setMusing('parting');
        parting.current = window.setTimeout(() => setMusing(false), SUBTITLE_FADE_MS);
      }, SUBTITLE_HOLD_MS);
    });
  }, [musing, quiet]);
  useEffect(() => {
    if (place !== 'shelf' || state !== 'browsing') quiet();
  }, [place, state, quiet]);
  useEffect(() => quiet, [quiet]);

  /** A Box chosen on purpose (a tap, an arrow key) puts the Bust's line away. */
  const pick = useCallback(
    (slug: string | null) => {
      quiet();
      setPointed(null);
      setFocusedSlug(slug);
    },
    [quiet]
  );

  /**
   * The mouse came onto something, or left it. The name goes a moment after
   * the pointer does, so crossing the gap between two Spines does not flash
   * the opening line up in between.
   *
   * Reads the state from a ref so that it is the same function for good: a new
   * one would let go of whatever the pointer is on (see usePointing).
   */
  const stateNow = useRef(state);
  stateNow.current = state;
  const point = useCallback<OnPoint>((at, over) => {
    window.clearTimeout(leaving.current);
    setHovering(over);
    if (over) {
      setPointed(at);
      // The mouse has moved on from whatever was picked before it.
      if (stateNow.current === 'browsing') setFocusedSlug(null);
    } else {
      leaving.current = window.setTimeout(() => setPointed(null), LINGER_MS);
    }
  }, []);
  useEffect(() => () => window.clearTimeout(leaving.current), []);
  // A different place: what was under the pointer is not any more.
  useEffect(() => setPointed(null), [place]);
  /** A Pin is another site, so unlike every other door it opens beside the room. */
  const openPin = useCallback((pin: ShelfPin) => {
    window.open(pin.url, '_blank', 'noopener');
  }, []);

  const openBooks = useCallback(() => {
    window.location.href = '/books';
  }, []);

  // The record turns for as long as a song is on, wherever the camera is.
  useEffect(() => {
    turntable.playing = playing;
    return () => {
      turntable.playing = false;
    };
  }, [playing]);

  /** The sheet of paper on the Desk hands over to the Post, as a Box does. */
  const openPost = useCallback((slug: string) => {
    window.location.href = `/${slug}`;
  }, []);

  const inspect = useCallback(
    (slug: string) => {
      hear('take');
      setFocusedSlug(slug);
      setState('inspecting');
      setPlace('shelf');
      pushUrl(`/box/${slug}`);
    },
    [pushUrl]
  );

  const open = useCallback(() => {
    if (!focused) return;
    setState('opened');
    // Let the lid finish lifting, then hand over to the Write-up.
    window.setTimeout(() => {
      window.location.href = `/${focused.slug}`;
    }, 650);
  }, [focused]);

  // Back and forward move between Browsing and Inspecting without tearing the
  // scene down. A 3D page that swallows the back button feels broken.
  useEffect(() => {
    const onPop = () => {
      const path = window.location.pathname;
      const match = path.match(/^\/box\/([^/]+)$/);
      if (match) {
        setFocusedSlug(match[1]);
        setState('inspecting');
        setPlace('shelf');
      } else {
        setState('browsing');
        setPlace(placeFor(path));
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Keyboard: the Shelf is navigable without a mouse.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      // At the Laptop the keys belong to Bones (1, 2 and 3), except the way out.
      if (place === 'laptop') {
        if (e.key === 'Escape') {
          e.preventDefault();
          goTo('desk');
        }
        return;
      }

      // At the Console the arrows flip through the records, not the Boxes.
      if (place === 'console') {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          flipRecord(1);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          flipRecord(-1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          togglePlay();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          goTo('shelf');
        }
        return;
      }

      // The Desk's way out, as at the Console: Escape goes back to the room.
      if (place === 'desk' && e.key === 'Escape') {
        e.preventDefault();
        goTo('shelf');
        return;
      }

      const i = ordered.findIndex((p) => p.slug === outSlug);

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        pick(ordered[Math.min(ordered.length - 1, i + 1)]?.slug ?? outSlug);
        if (state !== 'browsing') browse();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        pick(ordered[Math.max(0, i - 1)]?.slug ?? outSlug);
        if (state !== 'browsing') browse();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (state === 'browsing' && outSlug) inspect(outSlug);
        else if (state === 'inspecting') open();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        if (state === 'inspecting') {
          browse();
          window.history.back();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, place, ordered, outSlug, browse, inspect, open, flipRecord, togglePlay, goTo, pick]);

  /** Only while Browsing the Shelf, and not over the Bust's line. */
  const naming =
    browsingShelf && !musing && pointed ? captionFor(pointed, { post, records, pins }) : null;

  return (
    <div className="shelf" data-state={state} data-hovering={hovering ? 'true' : undefined}>
      <Canvas
        className="shelf-canvas"
        // Plain PCF: three.js dropped the soft shadow map, and asking for it
        // only fell back to this with a console warning.
        shadows="percentage"
        // No tone mapping. Almost everything on screen is baked, and a bake
        // left Blender already mapped to a display; mapping the canvas again
        // was only ever right for the Books, and a Book at rest is now baked
        // light too. With the canvas flat, printing times baked light comes
        // out exactly as Cycles rendered it, and the live lights in Scene.tsx
        // are set to meet it. See docs/adr/0006.
        flat
        // Measure immediately rather than on a debounce, so the first frame is
        // not missed when the island mounts into a container still settling.
        resize={RESIZE}
        dpr={dpr}
        camera={CAMERA}
        // A click on nothing in particular puts the Bust's line away.
        onPointerMissed={quiet}
      >
        <Suspense fallback={null}>
          <Scene
            sections={sections}
            focusedSlug={outSlug}
            state={state}
            place={place}
            post={post}
            textureSize={phone ? 512 : 1024}
            phone={phone}
            onFocus={pick}
            onInspect={inspect}
            onOpenPost={openPost}
            onPoint={point}
            records={records}
            recordIndex={recordIndex}
            boardGames={boardGames}
            pins={pins}
            onOpenPin={openPin}
            onVisitConsole={visitConsole}
            onFlipRecord={flipRecord}
            onTogglePlay={togglePlay}
            onOpenGames={openGames}
            onOpenBooks={openBooks}
            onVisitLaptop={visitLaptop}
            onBust={bust}
          />
        </Suspense>
      </Canvas>

      {/* The Shelf hides the ordinary page chrome, so it carries its own way
          out. Real links, not hit targets in the canvas. */}
      <nav className="shelf-nav">
        <a className="shelf-brand" href="/work">
          <span className="shelf-brand-mark">*</span>
          <span className="shelf-brand-name">Evan Greenhough</span>
        </a>
        <div className="shelf-nav-links">
          {/* Real links, intercepted. Without JavaScript these are ordinary
              links to ordinary pages; with the room live they move the camera
              and push the same URL instead. Modified clicks fall through, so
              open-in-new-tab still does what it says. */}
          <a
            href="/work"
            aria-current={place === 'shelf' ? 'page' : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              goTo('shelf');
            }}
          >
            Work
          </a>
          <a
            href="/writing"
            aria-current={place === 'desk' ? 'page' : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              goTo('desk');
            }}
          >
            Writing
          </a>
          {/* The Room's sound. A switch, not a link, and it says which way it is. */}
          <button
            type="button"
            className="shelf-sound"
            aria-pressed={sounding}
            onClick={() => setSound(!sounding)}
          >
            Sound <span className="shelf-sound-state">{sounding ? 'on' : 'off'}</span>
          </button>
        </div>
      </nav>

      {/* At the Desk the HUD belongs to the Post, not to whichever Box the
          Shelf happens to have focused. Same panel, different subject: the
          room has two places and the text under it has to say which one you
          are standing in. */}
      {place === 'desk' && post && (
        <div className="shelf-hud">
          <div className="shelf-hud-text">
            <div className="shelf-hud-eyebrow">{post.date}</div>
            <h2 className="shelf-hud-title">{post.title}</h2>
            <p className="shelf-hud-summary">{post.excerpt}</p>
          </div>
          <div className="shelf-hud-actions">
            <button className="shelf-btn" onClick={() => openPost(post.slug)}>
              Read it
            </button>
            {/* Not /writing: that is this view, so the link went nowhere. */}
            <a className="shelf-btn ghost" href="/writing/all">
              All writing
            </a>
            <a
              className="shelf-btn ghost"
              href="/play"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                goTo('laptop');
              }}
            >
              Play Bones
            </a>
            <a
              className="shelf-btn ghost"
              href="/work"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                goTo('shelf');
              }}
            >
              Back to the room
            </a>
          </div>
        </div>
      )}

      {/* At the Laptop the game is on the screen, and the HUD only says what it
          is, whose rules they are, and the way back to the Desk. On a phone the
          screen is too small to play on, so the game itself comes up here. */}
      {place === 'laptop' && (
        <div className={phone ? 'shelf-hud shelf-hud-play' : 'shelf-hud'}>
          {phone ? (
            <div className="shelf-play">
              <Bones />
            </div>
          ) : (
            <div className="shelf-hud-text">
              <div className="shelf-hud-eyebrow">On the laptop</div>
              <h2 className="shelf-hud-title">Bones</h2>
              <p className="shelf-hud-summary">
                Knucklebones from <em>Cult of the Lamb</em>, against the computer. Click a column
                or press 1, 2 or 3. Matching dice multiply and knock out the other side's.
              </p>
            </div>
          )}
          <div className="shelf-hud-actions">
            <button className="shelf-btn ghost" onClick={() => goTo('desk')}>
              Back to the desk
            </button>
          </div>
        </div>
      )}

      {/* At the Console the HUD belongs to the record that is out of the row.
          The player is YouTube's own, asked for only once a record is put on,
          and it stays on screen while it plays wherever the camera goes. */}
      {playing && record && (
        <iframe
          className="shelf-player"
          key={record.youtube}
          src={`https://www.youtube-nocookie.com/embed/${record.youtube}?autoplay=1&rel=0`}
          title={`${record.song} by ${record.artist}`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      )}
      {place === 'console' && record && (
        <div className="shelf-hud">
          <div className="shelf-hud-text">
            <div className="shelf-hud-eyebrow">
              {record.artist} &middot; {recordIndex + 1} of {records.length}
            </div>
            <h2 className="shelf-hud-title">{record.song}</h2>
            <p className="shelf-hud-summary">
              {record.album ? `From ${record.album}.` : 'A single.'} Flip through the sleeves, then put
              one on.
            </p>
          </div>
          <div className="shelf-hud-actions">
            <button className="shelf-btn" onClick={togglePlay}>
              {playing ? 'Take it off' : 'Put it on'}
            </button>
            <button className="shelf-btn ghost" onClick={() => flipRecord(1)}>
              Next record
            </button>
            {boardGames.length > 0 && (
              <a className="shelf-btn ghost" href="/board-games">
                Board games
              </a>
            )}
            <a
              className="shelf-btn ghost"
              href="/work"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                goTo('shelf');
              }}
            >
              Back to the room
            </a>
          </div>
        </div>
      )}

      {place === 'shelf' && musing && (
        <div className={`shelf-hud shelf-hud-bust${musing === 'parting' ? ' parting' : ''}`}>
          <figure className="shelf-hud-text">
            <figcaption className="shelf-hud-eyebrow">
              {MEDITATION.author} &middot; {MEDITATION.source}
            </figcaption>
            <blockquote className="shelf-hud-title">{MEDITATION.text}</blockquote>
            <p className="shelf-hud-credit">Translated by {MEDITATION.translator}</p>
          </figure>
        </div>
      )}

      {naming && (
        <div className="shelf-hud">
          <div className="shelf-hud-text">
            <div className="shelf-hud-eyebrow">{naming.eyebrow}</div>
            <h2 className="shelf-hud-title">{naming.title}</h2>
            <p className="shelf-hud-summary">{naming.summary}</p>
          </div>
        </div>
      )}

      {place === 'shelf' && !focused && !musing && !naming && (
        <div className="shelf-hud">
          <div className="shelf-hud-text">
            <div className="shelf-hud-eyebrow">Work</div>
            <h2 className="shelf-hud-title">Pick something off the shelf</h2>
            <p className="shelf-hud-summary">
              {phone
                ? 'Tap a box to see what it is. Drag to look around the room, pinch to get closer.'
                : 'Point at a box to see what it is, click to take it down. Drag to look around the room, scroll to get closer.'}
            </p>
          </div>
        </div>
      )}

      {place === 'shelf' && focused && !musing && !naming && (
        <div className="shelf-hud">
          <div className="shelf-hud-text">
            <div className="shelf-hud-eyebrow">{focused.eyebrow}</div>
            <h2 className="shelf-hud-title">{focused.title}</h2>
            <p className="shelf-hud-summary">{focused.summary}</p>
          </div>
          <div className="shelf-hud-actions">
            {/* Not for a Box only pointed at: the button would go back in with
                it on the way over, and the Box itself is the thing to click. */}
            {state === 'browsing' ? (
              !previewed && (
                <button className="shelf-btn" onClick={() => inspect(focused.slug)}>
                  Take it off the shelf
                </button>
              )
            ) : (
              <>
                <button className="shelf-btn" onClick={open}>
                  Open it
                </button>
                <button className="shelf-btn ghost" onClick={() => {
                    browse();
                    setFocusedSlug(null);
                  }}>
                  Put it back
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
