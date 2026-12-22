import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import { deskLight, isFrozen, lampsNow, roomLight, roomTime, setLamps, stepDeskLamp, turntable } from './clock';
import { answer, stepAnswers, usePointing, type OnPoint, type Thing } from './pointing';
import { voiceLevel } from './voice';
import { model } from './models';

/**
 * The carcass and the room it stands in, modelled and lit in Blender.
 *
 * All three files are build artifacts of scripts/shelf.py. See docs/adr/0003
 * for the baking, docs/adr/0004 for why the room is a closed room with a
 * window rather than a floor and a wall fading into the page, and
 * docs/adr/0006 for the few things in it that move.
 */
const MODEL = model('shelf.glb');
const CARCASS_ATLAS = model('shelf-bake.webp');
/** The room atlas is 4096 on a desktop and half that on a phone. */
const ROOM_ATLAS = model('room-bake.webp');
const ROOM_ATLAS_SMALL = model('room-bake-2k.webp');
/**
 * The desk lamp's own light on the Room, and nothing else: black but for a
 * pool on the Desk. Added to the Room's atlas while the lamp is on. See
 * light_layer() in scripts/shelf.py.
 */
const DESK_ATLAS = model('room-desk.webp');
/**
 * The Monstera's leaves are cut-out cards. This is where the holes are, read
 * through each leaf's second UV set: see build_floor_plant() in shelf.py.
 */
const LEAF_MASK = model('leaf-mask.webp');
/** Matches the cut-off the model shipped with. */
const LEAF_CUTOFF = 0.224;

/** Meshes whose names start with this take the room atlas. */
const ROOM_PREFIX = 'Room';

/**
 * What moves, found by name. The loader strips the dots Blender puts in a
 * name, so 'Room.FloorPlant.Leaf.3' arrives as 'RoomFloorPlantLeaf3'.
 */
const RECORD = /^RoomRecord$/;
const LEAF = /^Room(FloorPlant|TopPlant|Plant)Leaf/;
/** Marcus Aurelius. Dressing that answers when spoken to: see BustProps. */
const BUST = 'RoomBust';
/** The blank sheets baked onto the Pinboard. Taken down, because Pinned.tsx pins the real things over them. */
const BLANK_SHEET = /^RoomPinned\d$/;

/**
 * The Console's end panels run up through its top board, so each one's top
 * face lies in the plane of the top's own, inside it, and baked black because
 * no light reaches it. On a phone's coarser depth buffer the two took turns,
 * and the top's corners flickered dark. build_console in scripts/shelf.py
 * now stops the panels under the board; until the next bake, they are sunk
 * here instead. Once the model agrees this finds nothing to do.
 */
const CONSOLE_TOP = 'RoomConsoleTop';
const CONSOLE_ENDS = ['RoomConsoleSideL', 'RoomConsoleSideR'];
/** How far under the top's surface the panels end up. Clear of any phone's depth precision. */
const SINK = 0.004;

function sinkUnder(root: THREE.Object3D, topName: string, names: string[]) {
  const top = root.getObjectByName(topName);
  if (!top) return;
  root.updateMatrixWorld(true);
  const surface = new THREE.Box3().setFromObject(top).max.y;
  for (const name of names) {
    const part = root.getObjectByName(name);
    if (!part) continue;
    const over = new THREE.Box3().setFromObject(part).max.y - (surface - SINK);
    // The root is unscaled and unturned, so a world drop is a local one.
    if (over > 0) part.position.y -= over;
  }
}
/**
 * How much the Bust brightens under the pointer. In linear light, like every
 * number here: nearly twice the light is about a third brighter to the eye.
 */
const BUST_LIFT = 1.9;
/**
 * How much the things on and in the Console brighten under the pointer. They
 * are baked and cannot move to say they are doors, and they stand in the dim
 * end of the Room, so this is more than the Bust needs.
 */
const CONSOLE_LIFT = 2.4;
/** The Console's things in the model, by which of them they are. */
const CONSOLE_THINGS: [Thing, RegExp][] = [
  ['player', /^Room(Player|Record$)/],
  ['sleeves', /^RoomSleeves/],
  ['games', /^RoomGame\d/],
];
/** How much brighter he gets at the loudest of his line. A glow that follows the voice, since a bust cannot move its lips. */
const BUST_VOICE = 0.3;
/** Hit box margin around the Bust, so a head this small is not fiddly to click. */
const BUST_MARGIN = 0.03;
/** 33⅓ rpm, in radians a second. */
const RECORD_SPEED = (100 / 3 / 60) * Math.PI * 2;

function prepare(texture: THREE.Texture) {
  // glTF UVs have their origin at the top left, unlike everything else three
  // loads, so a texture applied by hand has to be told not to flip.
  texture.flipY = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Give a baked material the desk lamp's light as well.
 *
 * Light adds, so the Room with the lamp on is the Room without it plus what
 * the lamp alone throws, and both of those are atlases over the same UVs. The
 * sum is taken here, in linear light, before the Room's own colour scales it:
 * so the lamps still strike together, and switching this one is a number.
 */
function withDeskLight(material: THREE.MeshBasicMaterial, deskMap: THREE.Texture) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uDeskMap = { value: deskMap };
    shader.uniforms.uDesk = deskLight;
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uDeskMap;\nuniform float uDesk;')
      .replace(
        '#include <map_fragment>',
        '#include <map_fragment>\ndiffuseColor.rgb += diffuse * texture2D( uDeskMap, vMapUv ).rgb * uDesk;'
      );
  };
  // Or three hands it the program compiled for a plain material with a map.
  material.customProgramCacheKey = () => 'desk-light';
  return material;
}

interface Leaf {
  object: THREE.Object3D;
  rest: THREE.Euler;
  phase: number;
  /** Radians. The big plant's leaves move more than the little ones'. */
  reach: number;
}

/**
 * Everything here is drawn with MeshBasicMaterial, which takes no light.
 * That is the point: the lamplight, the bounce, the occlusion in the corners
 * and the shelf's own shadow on the floor and wall are all in the atlases
 * already. Lighting it again would put a second sun in a room that has one.
 *
 * Two atlases rather than one, because a floor is mostly empty and a carcass
 * is mostly edges. Sharing a map makes the soft shadow and the grain on a
 * board edge compete for the same texels, and both lose.
 */
interface Props {
  phone?: boolean;
  /**
   * The Bust leads nowhere, and is not a View (docs/adr/0005 keeps the last
   * one for the Pinboard). Clicking it only puts a line of the Meditations in
   * the HUD; the camera does not move.
   */
  onBust?: () => void;
  onPoint: OnPoint;
}

export function ShelfModel({ phone = false, onBust, onPoint }: Props) {
  const pointing = usePointing('bust', onPoint, !!onBust);
  const bustVoice = useRef(0);
  const { scene } = useGLTF(MODEL);
  const [carcassMap, roomMap, leafMask, deskMap] = useTexture([
    CARCASS_ATLAS,
    phone ? ROOM_ATLAS_SMALL : ROOM_ATLAS,
    LEAF_MASK,
    DESK_ATLAS,
  ]);

  const built = useMemo(() => {
    // No tone mapping on these, for the same reason they take no light: an
    // atlas left Blender already mapped to a display. The canvas as a whole
    // is untone-mapped now (see Shelf.tsx), so this flag is belt and braces.
    //
    // The colour is the one live thing about a baked surface. Every material
    // here shares roomLight, the single colour the lamps' level is written
    // to, so the whole room comes up together when they strike.
    const baked = (map: THREE.Texture) => {
      const material = new THREE.MeshBasicMaterial({ map: prepare(map), toneMapped: false });
      material.color = roomLight;
      return material;
    };

    const carcassMaterial = baked(carcassMap);
    // The Room takes the desk lamp, and so does the Book stack (see
    // bakedLight.ts). The carcass is baked with it on: what it puts on the
    // Shelf from two metres off is too little to switch.
    const desk = prepare(deskMap);
    const roomMaterial = withDeskLight(baked(roomMap), desk);
    // The Bust gets its own copy of the room's material so it alone can
    // brighten under the pointer. Its colour follows roomLight every frame.
    const bustMaterial = new THREE.MeshBasicMaterial({ map: roomMaterial.map, toneMapped: false });
    // And so do the Console's things, for the same reason.
    const lit = CONSOLE_THINGS.map(([thing, name]) => ({
      thing,
      name,
      material: new THREE.MeshBasicMaterial({ map: roomMaterial.map, toneMapped: false }),
    }));
    // The big plant's leaves: the room's light, the model's own holes, and
    // both faces, since a leaf is a single card seen from either side.
    const mask = prepare(leafMask);
    mask.colorSpace = THREE.NoColorSpace;
    mask.channel = 1;
    const leafMaterial = new THREE.MeshBasicMaterial({
      map: roomMaterial.map,
      alphaMap: mask,
      alphaTest: LEAF_CUTOFF,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    leafMaterial.color = roomLight;
    let bust: THREE.Object3D | null = null;

    const root = scene.clone(true);
    const leaves: Leaf[] = [];
    let record: THREE.Object3D | null = null;

    root.traverse((child) => {
      if (RECORD.test(child.name)) record = child;
      if (child.name === BUST) bust = child;
      if (BLANK_SHEET.test(child.name)) child.visible = false;
      if (LEAF.test(child.name)) {
        leaves.push({
          object: child,
          rest: child.rotation.clone(),
          phase: leaves.length * 2.399,
          reach: child.name.includes('FloorPlant') ? 0.022 : 0.012,
        });
      }

      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;
      // A joined object arrives as a group of meshes, one per material, under
      // a node carrying the name. Either the mesh or its parent says "Room".
      const named = mesh.name.startsWith(ROOM_PREFIX) || !!mesh.parent?.name.startsWith(ROOM_PREFIX);
      const isBust = mesh.name === BUST || mesh.parent?.name === BUST;
      const isCutout = /^RoomFloorPlantLeaf/.test(mesh.name) || /^RoomFloorPlantLeaf/.test(mesh.parent?.name ?? '');
      const thing = lit.find(({ name }) => name.test(mesh.name) || name.test(mesh.parent?.name ?? ''));
      mesh.material = thing ? thing.material : isBust ? bustMaterial : isCutout ? leafMaterial : named ? roomMaterial : carcassMaterial;
      // Baked surfaces neither cast nor receive at runtime; their shading is
      // already in the texture. Only a Book in the hand does real-time shadow.
      mesh.castShadow = false;
      mesh.receiveShadow = false;
    });
    sinkUnder(root, CONSOLE_TOP, CONSOLE_ENDS);
    // Where the Bust stands, for a hit box around it. The root sits at the
    // origin, so its own bounds are already in the Room's coordinates.
    let bustBox: { center: THREE.Vector3; size: THREE.Vector3 } | null = null;
    if (bust) {
      root.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(bust).expandByScalar(BUST_MARGIN);
      bustBox = { center: box.getCenter(new THREE.Vector3()), size: box.getSize(new THREE.Vector3()) };
    }
    return { root, leaves, record: record as THREE.Object3D | null, bustMaterial, bustBox, lit };
  }, [scene, carcassMap, roomMap, leafMask, deskMap]);

  useFrame((_, delta) => {
    const t = roomTime();
    stepAnswers(delta);

    built.bustMaterial.color.copy(roomLight);
    built.bustMaterial.color.multiplyScalar(1 + (BUST_LIFT - 1) * answer.bust.level);
    for (const { thing, material } of built.lit) {
      material.color.copy(roomLight).multiplyScalar(1 + (CONSOLE_LIFT - 1) * answer[thing].level);
    }
    // Eased, so the glow swells and settles with the voice rather than flickering on every syllable.
    bustVoice.current += (voiceLevel() - bustVoice.current) * Math.min(1, delta * 12);
    if (bustVoice.current > 0.002) built.bustMaterial.color.multiplyScalar(1 + bustVoice.current * BUST_VOICE);

    // The lamps strike once, when the room first draws.
    setLamps(lampsNow());
    // And the desk lamp follows its switch.
    stepDeskLamp(delta, answer.lamp.over);

    // The record turns while a song is playing, and stands still otherwise.
    // Its light is baked, and a baked highlight that turned with it would be
    // wrong, but vinyl at this size is a black disc with a label: what turns
    // is the label, and that is all that needs to.
    if (built.record && turntable.playing && !isFrozen) {
      built.record.rotation.y -= delta * RECORD_SPEED;
    }

    // Leaves, a degree or so, each on its own time. Enough that the corner of
    // the eye catches it and not enough that the baked shadows give it away.
    for (const leaf of built.leaves) {
      leaf.object.rotation.x = leaf.rest.x + Math.sin(t * 0.83 + leaf.phase) * leaf.reach;
      leaf.object.rotation.z = leaf.rest.z + Math.sin(t * 0.61 + leaf.phase * 1.7) * leaf.reach * 0.7;
    }
  });

  const box = built.bustBox;
  return (
    <>
      <primitive object={built.root} />
      {box && onBust && (
        // An invisible box rather than handlers on the room itself, so the
        // pointer is only raycast against six faces and not every wall.
        <mesh
          position={box.center}
          onClick={(e) => {
            e.stopPropagation();
            onBust();
          }}
          {...pointing}
        >
          <boxGeometry args={[box.size.x, box.size.y, box.size.z]} />
          <meshBasicMaterial colorWrite={false} depthWrite={false} />
        </mesh>
      )}
    </>
  );
}

// Asked for at module load, alongside the model, rather than when the model
// has arrived and the component first renders. Suspense fetches in the order
// it suspends, which made these a second round trip behind the .glb.
useGLTF.preload(MODEL);
useTexture.preload(CARCASS_ATLAS);
useTexture.preload(LEAF_MASK);
useTexture.preload(DESK_ATLAS);
