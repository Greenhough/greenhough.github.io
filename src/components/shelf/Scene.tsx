import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, SoftShadows } from '@react-three/drei';
import { Box, BOX } from './Box';
import { SHELF, ShelfUnit, SectionLabel, sectionFloorY, slotX } from './ShelfUnit';
import { palette } from './palette';
import type { ShelfSection, ShelfState } from './types';

interface Props {
  sections: ShelfSection[];
  focusedSlug: string | null;
  state: ShelfState;
  textureSize: number;
  onFocus: (slug: string) => void;
  onInspect: (slug: string) => void;
  onHover: (hovering: boolean) => void;
}

/** How far forward a Box comes when it is held out for Inspecting. Matches Box.tsx. */
const INSPECT_FORWARD = 1.5;

interface Focus {
  x: number;
  y: number;
}

/**
 * Where the camera wants to be. Browsing travels the Shelf with the focused
 * Box; Inspecting comes in close on the Box held out in front of it.
 */
function cameraTargets(state: ShelfState, focus: Focus | null, pullBack: number) {
  if (!focus) {
    return {
      position: new THREE.Vector3(0, 0, 4.4 * pullBack),
      lookAt: new THREE.Vector3(0, 0, 0),
    };
  }
  if (state === 'inspecting' || state === 'opened') {
    // Aim to the left of the held Box so it sits in the right half of the
    // frame, clear of the HUD text running down the left.
    const held = new THREE.Vector3(focus.x, focus.y + 0.12, INSPECT_FORWARD);
    const aim = new THREE.Vector3(held.x - 0.42, held.y + 0.04, held.z);
    return {
      position: new THREE.Vector3(aim.x, aim.y + 0.1, held.z + 2.45 * pullBack),
      lookAt: aim,
    };
  }
  // Browsing: travel with the focused Box, but damped, so the whole Shelf stays
  // in frame and the camera drifts rather than swinging. Biased upward to keep
  // the Shelf clear of the HUD along the bottom edge.
  const driftX = focus.x * 0.55;
  return {
    position: new THREE.Vector3(driftX, focus.y * 0.45 + 0.3, 3.5 * pullBack),
    lookAt: new THREE.Vector3(driftX, focus.y * 0.45 - 0.05, 0),
  };
}

export function Scene({
  sections,
  focusedSlug,
  state,
  textureSize,
  onFocus,
  onInspect,
  onHover,
}: Props) {
  const p = palette();
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const lookAt = useRef(new THREE.Vector3(0, 0, 0));

  // A phone held upright is far narrower than it is tall, so the same camera
  // distance that frames the Shelf on a desktop crops it on a phone. Pull back
  // by however much the viewport is narrower than 4:3.
  const aspect = size.width / Math.max(1, size.height);
  const pullBack = Math.min(2.2, Math.max(1, 1.333 / Math.max(0.3, aspect)));

  // Resolve the focused Box's resting place so the camera knows where to go.
  let focus: Focus | null = null;
  sections.forEach((section, si) => {
    section.projects.forEach((project, pi) => {
      if (project.slug === focusedSlug) {
        focus = {
          x: slotX(pi),
          y: sectionFloorY(si, sections.length) + BOX.height / 2,
        };
      }
    });
  });

  useFrame((_, delta) => {
    const ease = 1 - Math.pow(0.0025, delta);
    const { position, lookAt: target } = cameraTargets(state, focus, pullBack);
    camera.position.lerp(position, ease);
    lookAt.current.lerp(target, ease);
    camera.lookAt(lookAt.current);
  });

  // The carcass stands on a plinth, so the floor sits below both.
  const unitHeight = sections.length * (SHELF.openingHeight + SHELF.plank) + SHELF.plank;
  const roomFloorY = -unitHeight / 2 - SHELF.plinth;

  return (
    <>
      {/* Soft shadow edges. Contact is sharp, the far end of a shadow is not. */}
      <SoftShadows size={26} samples={10} focus={0.9} />

      {/*
        Lighting is an environment built from emissive panels rather than a
        downloaded HDR: it costs nothing to ship and gives the timber something
        to reflect, which is most of what separates wood from brown plastic.
      */}
      <Environment resolution={256}>
        <Lightformer intensity={2.2} position={[2, 3, 4]} scale={[6, 6, 1]} color="#fff6e8" />
        <Lightformer intensity={0.9} position={[-4, 1, 2]} scale={[5, 5, 1]} color="#eef2ff" />
        <Lightformer intensity={0.5} position={[0, -2, 3]} scale={[6, 3, 1]} color="#fbfaf7" />
        <Lightformer
          intensity={1.1}
          position={[0, 5, -3]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 4, 1]}
          color="#ffffff"
        />
      </Environment>

      {/* The key. Everything else is bounce; this is what casts. */}
      <directionalLight
        position={[2.6, 4.2, 3.4]}
        intensity={2.1}
        color="#fff4e2"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-near={0.5}
        shadow-camera-far={18}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <ambientLight intensity={0.18} />

      {/* The floor it stands on. Fog takes it to the page colour at distance,
          so the room has no visible edge. */}
      <mesh
        position={[0, roomFloorY, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#cdc3b2" roughness={0.85} metalness={0} />
      </mesh>
      <fog attach="fog" args={[p.paper, 6, 17]} />

      <ShelfUnit sections={sections.length} />

      {sections.map((section, si) => {
        const floorY = sectionFloorY(si, sections.length);
        return (
          <group key={section.theme}>
            <SectionLabel text={section.theme} y={floorY + SHELF.openingHeight - 0.075} />
            {section.projects.map((project, pi) => (
              <Box
                key={project.slug}
                project={project}
                position={[slotX(pi), floorY + BOX.height / 2, 0]}
                textureSize={textureSize}
                focused={project.slug === focusedSlug && state === 'browsing'}
                inspecting={
                  project.slug === focusedSlug &&
                  (state === 'inspecting' || state === 'opened')
                }
                opened={project.slug === focusedSlug && state === 'opened'}
                onSelect={() =>
                  project.slug === focusedSlug ? onInspect(project.slug) : onFocus(project.slug)
                }
                onHover={onHover}
              />
            ))}
          </group>
        );
      })}

      <color attach="background" args={[p.paper]} />
    </>
  );
}
