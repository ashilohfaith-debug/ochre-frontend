"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function CameraRig({
  mouseRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const target = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    target.current.x = THREE.MathUtils.lerp(
      target.current.x,
      mouseRef.current.x * 0.35,
      0.04
    );
    target.current.y = THREE.MathUtils.lerp(
      target.current.y,
      -mouseRef.current.y * 0.2,
      0.04
    );
    state.camera.position.x = target.current.x;
    state.camera.position.y = target.current.y;
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}
