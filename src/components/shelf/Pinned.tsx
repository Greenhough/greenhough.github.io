import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { easeFor, roomLight } from './clock';
import { usePointing, type OnPoint } from './pointing';
import type { ShelfPin } from './types';

/**
 * What is pinned to the Pinboard: the Portrait, and the Pins.
 *
 * Drawn live for the Sticker's reason, that the room atlas gives a sheet this
 * size too few texels to hold a face. The four blank sheets the Room was baked
 * with are taken down in ShelfModel, and the cork behind them is baked dark,
 * so everything here has to cover the sheet it replaces: the Portrait the two
 * on the left, and each Pin one of the two on the right.
 */

/** Mirrors PINBOARD and ROOM["back"] in scripts/shelf.py. */
const BOARD = { x: (1.08 + 2.36) / 2, y: (0.36 + 1.12) / 2 };
const CORK_FACE = -0.52 + 0.012 + 0.012;
/** Clear of the cork, and of the shadow on it, by enough for a phone's coarser depth buffer. */
const SHADOW_LIFT = 0.003;
const LIFT = 0.007;

interface Spot {
  /** From the middle of the board, in metres. */
  dx: number;
  dy: number;
  w: number;
  h: number;
  /** Degrees, anticlockwise. Nothing pinned to a board is ever square. */
  tilt: number;
}

const PORTRAIT = '/assets/pinboard/evan-in-oils.webp';
const PORTRAIT_SPOT: Spot = { dx: -0.328, dy: 0, w: 0.5, h: 0.64, tilt: 1 };
/** Where the Pins go, in order. A third site needs a third spot. */
const PIN_SPOTS: Spot[] = [
  { dx: 0.1, dy: 0.175, w: 0.285, h: 0.369, tilt: 3 },
  { dx: 0.255, dy: -0.19, w: 0.4, h: 0.307, tilt: -2.5 },
];

/** How bright the board is, under the floor lamp. */
const LIT = new THREE.Color(0.86, 0.77, 0.66);
/**
 * A Pin under the pointer: brighter, and a little off the cork towards you,
 * leaving its shadow behind. Quiet, as docs/adr/0005 asks.
 */
const HOVER = { light: 1.35, out: 0.03, size: 1.05 };

/** A soft dark rectangle, for the shadow a sheet throws on the cork. */
function paintShadow(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.filter = 'blur(9px)';
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(24, 24, 208, 208);
  return new THREE.CanvasTexture(canvas);
}
/** The sheet's share of the shadow's canvas. */
const SHADOW_FIT = 208 / 256;

interface SheetProps {
  src: string;
  spot: Spot;
  shadow: THREE.Material;
  /** Lit up, because the pointer is on it. */
  over?: { current: boolean };
  handlers?: Record<string, (e: { stopPropagation: () => void }) => void>;
}

function Sheet({ src, spot, shadow, over, handlers }: SheetProps) {
  const map = useTexture(src);
  const material = useMemo(() => {
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    map.needsUpdate = true;
    return new THREE.MeshBasicMaterial({ map, toneMapped: false });
  }, [map]);

  const sheet = useRef<THREE.Mesh>(null);
  const level = useRef(0);
  useFrame((_, delta) => {
    level.current += ((over?.current ? 1 : 0) - level.current) * easeFor(delta, 0.0002);
    const up = level.current;
    material.color.copy(LIT).multiply(roomLight).multiplyScalar(1 + (HOVER.light - 1) * up);
    sheet.current?.position.setZ(LIFT + HOVER.out * up);
    sheet.current?.scale.setScalar(1 + (HOVER.size - 1) * up);
  });

  return (
    <group
      position={[BOARD.x + spot.dx, BOARD.y + spot.dy, CORK_FACE]}
      rotation={[0, 0, THREE.MathUtils.degToRad(spot.tilt)]}
    >
      {/* Down and to the left: the floor lamp hangs off the board's right. */}
      <mesh position={[-0.004, -0.005, SHADOW_LIFT]} material={shadow}>
        <planeGeometry args={[spot.w / SHADOW_FIT, spot.h / SHADOW_FIT]} />
      </mesh>
      <mesh ref={sheet} position={[0, 0, LIFT]} material={material} {...handlers}>
        <planeGeometry args={[spot.w, spot.h]} />
      </mesh>
    </group>
  );
}

/** A Sheet that is a door: it brightens under the pointer and opens its site. */
function Pin({
  pin,
  spot,
  shadow,
  active,
  onOpen,
  onPoint,
}: {
  pin: ShelfPin;
  spot: Spot;
  shadow: THREE.Material;
  active: boolean;
  onOpen: (pin: ShelfPin) => void;
  onPoint: OnPoint;
}) {
  const over = useRef(false);
  const point = useMemo<OnPoint>(
    () => (at, now) => {
      over.current = now;
      onPoint(at, now);
    },
    [onPoint]
  );
  const pointing = usePointing(`pin:${pin.id}`, point, active);
  const handlers = active
    ? {
        onClick: (e: { stopPropagation: () => void }) => {
          e.stopPropagation();
          onOpen(pin);
        },
        ...pointing,
      }
    : undefined;
  return <Sheet src={pin.art} spot={spot} shadow={shadow} over={over} handlers={handlers} />;
}

interface Props {
  pins: ShelfPin[];
  /** Only from the Shelf: at the other Views the board is background. */
  active: boolean;
  onOpen: (pin: ShelfPin) => void;
  onPoint: OnPoint;
}

export function Pinned({ pins, active, onOpen, onPoint }: Props) {
  const shadow = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: paintShadow(),
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  return (
    <>
      <Sheet src={PORTRAIT} spot={PORTRAIT_SPOT} shadow={shadow} />
      {pins.slice(0, PIN_SPOTS.length).map((pin, i) => (
        <Pin key={pin.id} pin={pin} spot={PIN_SPOTS[i]} shadow={shadow} active={active} onOpen={onOpen} onPoint={onPoint} />
      ))}
    </>
  );
}

useTexture.preload(PORTRAIT);
