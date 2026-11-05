import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { paintLabel, toTexture, ensureFonts } from './covers';
import { makeWood, OAK, type WoodMaps } from './wood';
import { palette } from './palette';
import { BOX } from './Box';

/**
 * The Shelf, built from code geometry.
 *
 * ADR 0001 has the Shelf as an imported model. It is code geometry so the
 * scene works without waiting on a .glb, and a shelf is honestly uprights and
 * planks. What makes it read as furniture rather than as boxes is the detail
 * here: bevelled arrises, grain that runs the length of each board, and a
 * plinth so it sits on the floor instead of floating.
 */

/** One Box plus the air beside it. */
export const SLOT = BOX.thickness + 0.055;
/** Slots per Section. More than there are Projects, so the Shelf has room to grow. */
export const SLOTS = 6;

export const SHELF = {
  innerWidth: SLOTS * SLOT,
  openingHeight: BOX.height + 0.16,
  depth: BOX.width + 0.1,
  plank: 0.045,
  side: 0.055,
  back: 0.03,
  /** The base the carcass stands on. */
  plinth: 0.07,
};

/** Timber is never dead square: a planed arris catches a highlight. */
const BEVEL = 0.006;

/** Y of the floor of a Section, counting from the top down. */
export function sectionFloorY(index: number, total: number): number {
  const unitHeight = total * (SHELF.openingHeight + SHELF.plank) + SHELF.plank;
  const top = unitHeight / 2;
  return top - SHELF.plank - (index + 1) * SHELF.openingHeight - index * SHELF.plank;
}

/** X of a slot within a Section, left-aligned so new Projects fill rightwards. */
export function slotX(index: number): number {
  return -SHELF.innerWidth / 2 + SLOT / 2 + index * SLOT;
}

/**
 * Paints the timber once and lends it out. Every board shares one set of maps;
 * each gets its own cheap clone so the grain can be scaled and turned to run
 * the length of that board.
 */
function useWood(): WoodMaps | null {
  const [maps, setMaps] = useState<WoodMaps | null>(null);

  useEffect(() => {
    // One board's worth of timber is painted, and every piece tints and
    // rescales its own copy. Painting a separate map per species looked no
    // better and cost three times the pixel work, which the Spines pay for:
    // they queue behind it on the main thread.
    //
    // It waits, too. The Spines are what you read; the Shelf is what they
    // stand on.
    const id = window.setTimeout(() => setMaps(makeWood(512, OAK)), 1200);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(
    () => () => {
      maps?.map.dispose();
      maps?.roughnessMap.dispose();
    },
    [maps]
  );

  return maps;
}

/** A board's own copy of the timber, scaled and turned for its grain direction. */
function boardMaterial(
  wood: WoodMaps | null | undefined,
  repeat: [number, number],
  rotate: boolean,
  /** Flat colour used until the timber has been painted. */
  tint: string,
  /**
   * Highest anisotropic filtering the card allows. Without it the grain on any
   * surface seen at a glancing angle, which on a shelf is most of them, breaks
   * into bands.
   */
  anisotropy: number,
  /** Multiplied over the grain. Used to let a board sit back. */
  shade = '#ffffff'
): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: wood ? shade : tint,
    roughness: 0.62,
    metalness: 0,
  });
  if (!wood) return material;

  const map = wood.map.clone();
  const roughnessMap = wood.roughnessMap.clone();
  for (const t of [map, roughnessMap]) {
    t.repeat.set(repeat[0], repeat[1]);
    t.center.set(0.5, 0.5);
    t.rotation = rotate ? Math.PI / 2 : 0;
    t.anisotropy = anisotropy;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.needsUpdate = true;
  }
  material.map = map;
  material.roughnessMap = roughnessMap;
  material.needsUpdate = true;
  return material;
}

function SectionLabel({ text, y }: { text: string; y: number }) {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let cancelled = false;
    let made: THREE.CanvasTexture | null = null;
    (async () => {
      await ensureFonts();
      if (cancelled) return;
      const canvas = document.createElement('canvas');
      paintLabel(canvas, text, 512);
      made = toTexture(canvas);
      if (cancelled) {
        made.dispose();
        return;
      }
      setTexture(made);
    })();
    return () => {
      cancelled = true;
      made?.dispose();
    };
  }, [text]);

  if (!texture) return null;

  const w = SHELF.innerWidth * 0.62;
  return (
    <mesh position={[-SHELF.innerWidth / 2 + w / 2, y, SHELF.depth / 2 + 0.004]}>
      <planeGeometry args={[w, w * 0.14]} />
      <meshBasicMaterial map={texture} toneMapped={false} transparent />
    </mesh>
  );
}

export function ShelfUnit({ sections }: { sections: number }) {
  const p = palette();
  const wood = useWood();
  const maxAnisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy());
  const unitHeight = sections * (SHELF.openingHeight + SHELF.plank) + SHELF.plank;
  const outerWidth = SHELF.innerWidth + SHELF.side * 2;

  // Grain runs the length of every board: along X on the shelves, up the
  // uprights, and across the back panel.
  const materials = useMemo(() => {
    const a = maxAnisotropy;
    return {
      shelf: boardMaterial(wood, [1.1, 0.5], false, p.border, a),
      upright: boardMaterial(wood, [1.6, 0.5], true, p.border, a, '#efe4d6'),
      // Darker stock below, the way a plinth usually is.
      plinth: boardMaterial(wood, [1.2, 0.5], false, p.muted, a, '#8c745c'),
      // The back panel is a backdrop for the Covers, so it is held down: grain
      // running up rather than across, tighter, and shaded back.
      back: boardMaterial(wood, [2.4, 2.0], true, p.muted, a, '#8d7963'),
    };
  }, [wood, maxAnisotropy, p.border, p.muted]);

  useEffect(
    () => () => {
      for (const m of Object.values(materials)) {
        m.map?.dispose();
        m.roughnessMap?.dispose();
        m.dispose();
      }
    },
    [materials]
  );

  const planks = [];
  for (let i = 0; i <= sections; i++) {
    const y = unitHeight / 2 - SHELF.plank / 2 - i * (SHELF.openingHeight + SHELF.plank);
    planks.push(
      <RoundedBox
        key={`plank-${i}`}
        position={[0, y, 0]}
        args={[outerWidth, SHELF.plank, SHELF.depth]}
        radius={BEVEL}
        smoothness={2}
        material={materials.shelf}
        castShadow
        receiveShadow
      />
    );
  }

  // The carcass stays centred on the origin: the Boxes are positioned from
  // sectionFloorY outside this component, so moving it would unseat them.
  return (
    <group>
      {planks}

      {/* uprights */}
      {[-1, 1].map((side) => (
        <RoundedBox
          key={`side-${side}`}
          position={[side * (SHELF.innerWidth / 2 + SHELF.side / 2), 0, 0]}
          args={[SHELF.side, unitHeight, SHELF.depth]}
          radius={BEVEL}
          smoothness={2}
          material={materials.upright}
          castShadow
          receiveShadow
        />
      ))}

      {/* back panel, set behind the boxes so they read against something */}
      <mesh
        position={[0, 0, -SHELF.depth / 2 - SHELF.back / 2]}
        material={materials.back}
        receiveShadow
      >
        <boxGeometry args={[outerWidth, unitHeight, SHELF.back]} />
      </mesh>

      {/* plinth: the carcass stands on this rather than on its own edge */}
      <RoundedBox
        position={[0, -unitHeight / 2 - SHELF.plinth / 2, -0.012]}
        args={[outerWidth - 0.03, SHELF.plinth, SHELF.depth - 0.05]}
        radius={BEVEL}
        smoothness={2}
        material={materials.plinth}
        castShadow
        receiveShadow
      />
    </group>
  );
}

export { SectionLabel };
