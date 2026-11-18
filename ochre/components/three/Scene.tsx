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
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      aria-hidden="true"
    >
      <color attach="background" args={["#171410"]} />
      <fog attach="fog" args={["#171410", 6, 13]} />
      <Suspense fallback={null}>
        <Lighting />
        <DustField progressRef={progressRef} />
        <CameraRig mouseRef={mouseRef} />
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.55}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.4}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.25} darkness={0.6} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
