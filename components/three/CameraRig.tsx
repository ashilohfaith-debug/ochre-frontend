"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

interface CameraRigProps {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  progressRef: React.MutableRefObject<number>;
  rangeStart?: number;
  rangeEnd?: number;
}

/**
 * Drives the camera through five cinematic beats tied to scroll,
 * matching the OCHRE morph stages:
 *  1. Orchestrate — pulled back, wide establishing view over dust
 *  2. Collaborate — slight dolly in as ribbons form
 *  3. Harmonise   — closer still as clay mass assembles
 *  4. Reason      — closest, grain-level view of geometric structure
 *  5. Engineer    — eases back out to cleanly frame the crystal logo
 * Pointer parallax rides on top at all times, reducing as the
 * crystal resolves so the final form reads as stable.
 */
export default function CameraRig({
  mouseRef,
  progressRef,
  rangeStart = 0,
  rangeEnd = 0.92,
}: CameraRigProps) {
  const target = useRef({ x: 0, y: 0 });
  const dolly = useRef(6.4);

  useFrame((state) => {
    const raw = progressRef.current;
    const local = THREE.MathUtils.clamp(
      (raw - rangeStart) / (rangeEnd - rangeStart),
      0,
      1
    );

    // Five-beat z path matching the morph stages:
    //   0.0–0.3  dolly in from 6.4 → 5.2 (Orchestrate → Collaborate)
    //   0.3–0.6  continue in to 4.35 (Harmonise → Reason close-up)
    //   0.6–0.8  hold close for grain-level detail
    //   0.8–1.0  ease back out to 5.5 to frame the crystal logo
    const zPhase1 = THREE.MathUtils.smoothstep(local, 0.0, 0.3);
    const zPhase2 = THREE.MathUtils.smoothstep(local, 0.3, 0.6);
    const zSettle = THREE.MathUtils.smoothstep(local, 0.8, 1.0);

    let targetZ = THREE.MathUtils.lerp(6.4, 5.2, zPhase1);
    targetZ = THREE.MathUtils.lerp(targetZ, 4.35, zPhase2);
    targetZ = THREE.MathUtils.lerp(targetZ, 5.5, zSettle);
    dolly.current = THREE.MathUtils.lerp(dolly.current, targetZ, 0.045);

    // Slow lateral arc through the field so depth layers shift
    const arc = Math.sin(local * Math.PI) * 0.6;

    // Reduce mouse parallax influence during the crystal stage
    // so the final logo reads as stable and resolved
    const parallaxFade = 1.0 - THREE.MathUtils.smoothstep(local, 0.85, 1.0) * 0.7;

    target.current.x = THREE.MathUtils.lerp(
      target.current.x,
      mouseRef.current.x * 0.32 * parallaxFade + arc,
      0.045
    );
    target.current.y = THREE.MathUtils.lerp(
      target.current.y,
      -mouseRef.current.y * 0.18 * parallaxFade +
        Math.sin(local * Math.PI * 0.6) * 0.15,
      0.045
    );

    state.camera.position.x = target.current.x;
    state.camera.position.y = target.current.y;
    state.camera.position.z = dolly.current;
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}
