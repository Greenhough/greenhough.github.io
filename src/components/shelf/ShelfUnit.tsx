import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { paintLabel, toTexture, ensureFonts } from './covers';
import { PALETTE, makeToonGradient, pixelate } from './pixel';
import { BOX } from './Box';

/**
 * The Shelf, built from code geometry.
 *
 * ADR 0001 has the Shelf as an imported model. It is code geometry for now so
 * the scene works end to end without waiting on a .glb; a shelf is uprights and
 * planks, which code geometry handles honestly. Swapping in a Draco-compressed
 * model later means replacing this component, not the scene around it.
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
      pixelate(made);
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
    <mesh position={[-SHELF.innerWidth / 2 + w / 2, y, SHELF.depth / 2 + 0.002]}>
      <planeGeometry args={[w, w * 0.14]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

export function ShelfUnit({ sections }: { sections: number }) {
  const unitHeight = sections * (SHELF.openingHeight + SHELF.plank) + SHELF.plank;
  const outerWidth = SHELF.innerWidth + SHELF.side * 2;

  // One ramp shared by every board: light lands in three flat steps.
  const gradient = useMemo(() => makeToonGradient(3), []);
  useEffect(() => () => gradient.dispose(), [gradient]);

  const materials = useMemo(
    () => ({
      shelf: new THREE.MeshToonMaterial({ color: PALETTE.oak, gradientMap: gradient }),
      upright: new THREE.MeshToonMaterial({ color: PALETTE.timber, gradientMap: gradient }),
      plinth: new THREE.MeshToonMaterial({ color: PALETTE.walnut, gradientMap: gradient }),
      back: new THREE.MeshToonMaterial({ color: PALETTE.bark, gradientMap: gradient }),
    }),
    [gradient]
  );

  useEffect(
    () => () => {
      for (const m of Object.values(materials)) m.dispose();
    },
    [materials]
  );

  const planks = [];
  for (let i = 0; i <= sections; i++) {
    const y = unitHeight / 2 - SHELF.plank / 2 - i * (SHELF.openingHeight + SHELF.plank);
    planks.push(
      <mesh key={`plank-${i}`} position={[0, y, 0]} material={materials.shelf} castShadow receiveShadow>
        <boxGeometry args={[outerWidth, SHELF.plank, SHELF.depth]} />
      </mesh>
    );
  }

  // Square edges, not bevels: at this resolution a bevel is sub-pixel, and
  // hard corners are what the format is built on.
  return (
    <group>
      {planks}

      {[-1, 1].map((side) => (
        <mesh
          key={`side-${side}`}
          position={[side * (SHELF.innerWidth / 2 + SHELF.side / 2), 0, 0]}
          material={materials.upright}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[SHELF.side, unitHeight, SHELF.depth]} />
        </mesh>
      ))}

      <mesh
        position={[0, 0, -SHELF.depth / 2 - SHELF.back / 2]}
        material={materials.back}
        receiveShadow
      >
        <boxGeometry args={[outerWidth, unitHeight, SHELF.back]} />
      </mesh>

      <mesh
        position={[0, -unitHeight / 2 - SHELF.plinth / 2, -0.012]}
        material={materials.plinth}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[outerWidth - 0.03, SHELF.plinth, SHELF.depth - 0.05]} />
      </mesh>
    </group>
  );
}

export { SectionLabel };
