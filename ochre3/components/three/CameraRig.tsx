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
 * Drives the camera through three cinematic beats tied to scroll:
 *  1. Pulled back over the loose dust field (wide establishing view)
 *  2. Dollies in close as sand/clay/architecture assemble — close
 *     enough that individual grains are legible, like entering a
 *     microscopic world
 *  3. Eases back out as the final mark resolves, to frame it cleanly
 * Pointer parallax rides on top of this at all times.
 */
export default function CameraRig({
  mouseRef,
  progressRef,
  rangeStart = 0,
  rangeEnd = 0.55,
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

    // Three-beat z path: wide -> close (grain-level) -> settled reveal.
    const zNear = THREE.MathUtils.smoothstep(local, 0.0, 0.4);
    const zSettle = THREE.MathUtils.smoothstep(local, 0.72, 1.0);
    let targetZ = THREE.MathUtils.lerp(6.4, 4.35, zNear);
    targetZ = THREE.MathUtils.lerp(targetZ, 5.7, zSettle);
    dolly.current = THREE.MathUtils.lerp(dolly.current, targetZ, 0.045);

    // A slow lateral arc through the field, independent of pointer
    // parallax, so depth layers visibly shift against one another.
    const arc = Math.sin(local * Math.PI) * 0.7;

    target.current.x = THREE.MathUtils.lerp(
      target.current.x,
      mouseRef.current.x * 0.32 + arc,
      0.045
    );
    target.current.y = THREE.MathUtils.lerp(
      target.current.y,
      -mouseRef.current.y * 0.18 + Math.sin(local * Math.PI * 0.6) * 0.18,
      0.045
    );

    state.camera.position.x = target.current.x;
    state.camera.position.y = target.current.y;
    state.camera.position.z = dolly.current;
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}
