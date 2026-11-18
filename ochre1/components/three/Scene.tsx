"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import DustField from "./DustField";
import Lighting from "./Lighting";
import CameraRig from "./CameraRig";
import { useMousePositionRef } from "@/hooks/useMousePosition";

export default function Scene({
  progressRef,
}: {
  progressRef: React.MutableRefObject<number>;
}) {
  const mouseRef = useMousePositionRef();

  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      aria-hidden="true"
    >
      <color attach="background" args={["#171410"]} />
      <fog attach="fog" args={["#171410", 8.5, 17]} />
      <Suspense fallback={null}>
        <Lighting />
        <DustField progressRef={progressRef} />
        <CameraRig progressRef={progressRef} mouseRef={mouseRef} />
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.28}
            luminanceThreshold={0.42}
            luminanceSmoothing={0.25}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.22} darkness={0.55} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
