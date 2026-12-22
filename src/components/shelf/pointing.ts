import { useEffect, useMemo, useRef } from 'react';
import { easeFor } from './clock';
import type { ShelfPin, ShelfPost, ShelfRecord } from './types';

/**
 * What the mouse is pointing at.
 *
 * Everything in the Room that can be clicked answers the pointer the same two
 * ways: it changes where it stands, and the HUD names it. docs/adr/0005 rules
 * out key hints and a list of controls, so this is the whole of how a visitor
 * finds out what is a door.
 *
 * A finger does not point. Touch goes straight to the click, and none of this
 * runs for it.
 */
export type Thing = 'bust' | 'lamp' | 'laptop' | 'paper' | 'books' | 'player' | 'sleeves' | 'games';
export type Pointed = Thing | `box:${string}` | `pin:${string}`;
export type OnPoint = (at: Pointed, over: boolean) => void;

/** How far each Thing has answered, 0 to 1. Written once a frame by ShelfModel, read by whoever draws it. */
export const answer: Record<Thing, { over: boolean; level: number }> = {
  bust: { over: false, level: 0 },
  lamp: { over: false, level: 0 },
  laptop: { over: false, level: 0 },
  paper: { over: false, level: 0 },
  books: { over: false, level: 0 },
  player: { over: false, level: 0 },
  sleeves: { over: false, level: 0 },
  games: { over: false, level: 0 },
};
const THINGS = Object.values(answer);

/** Move every Thing towards whether it is pointed at. */
export function stepAnswers(delta: number): void {
  const ease = easeFor(delta, 0.0002);
  for (const thing of THINGS) thing.level += ((thing.over ? 1 : 0) - thing.level) * ease;
}

interface PointerLike {
  stopPropagation: () => void;
  pointerType?: string;
}

/** The pointer handlers for something that can be clicked, to spread on its mesh. */
export function usePointing(at: Pointed, onPoint: OnPoint, enabled = true) {
  const over = useRef(false);
  const set = useMemo(
    () => (now: boolean) => {
      if (over.current === now) return;
      over.current = now;
      if (at in answer) answer[at as Thing].over = now;
      onPoint(at, now);
    },
    [at, onPoint]
  );
  // It can stop being clickable, or go, with the pointer still on it.
  useEffect(() => {
    if (!enabled) set(false);
  }, [enabled, set]);
  useEffect(() => () => set(false), [set]);

  return useMemo(
    () => ({
      onPointerOver: (e: PointerLike) => {
        if (!enabled) return;
        e.stopPropagation();
        if (e.pointerType !== 'touch') set(true);
      },
      onPointerOut: () => set(false),
    }),
    [enabled, set]
  );
}

export interface Caption {
  eyebrow: string;
  title: string;
  summary: string;
}

interface Shown {
  post: ShelfPost | null;
  records: ShelfRecord[];
  pins: ShelfPin[];
}

/** What the HUD says about a thing pointed at. A Box is not here: it has a HUD of its own. */
export function captionFor(at: Pointed, { post, records, pins }: Shown): Caption | null {
  if (at.startsWith('box:')) return null;
  if (at.startsWith('pin:')) {
    const pin = pins.find((p) => `pin:${p.id}` === at);
    return pin ? { eyebrow: 'On the board', title: pin.title, summary: `${pin.blurb} Opens in a new tab.` } : null;
  }
  switch (at as Thing) {
    case 'bust':
      return { eyebrow: 'On the shelf', title: 'Marcus Aurelius', summary: 'Click to hear a line from the Meditations.' };
    case 'lamp':
      return { eyebrow: 'On the desk', title: 'Desk lamp', summary: 'Click to switch it on or off.' };
    case 'laptop':
      return { eyebrow: 'On the desk', title: 'Bones', summary: 'A dice game against the computer. Click to play.' };
    case 'paper':
      return post ? { eyebrow: 'Latest post', title: post.title, summary: post.excerpt } : null;
    case 'books':
      return { eyebrow: 'On the desk', title: 'Books', summary: 'Some of my favourites. Click to see them all.' };
    case 'player':
    case 'sleeves':
      return { eyebrow: 'In the corner', title: 'Records', summary: `${records.length} to flip through. Click to pick one and play it.` };
    case 'games':
      return { eyebrow: 'In the corner', title: 'Board games', summary: 'My top 10. Click to see the list.' };
  }
}
