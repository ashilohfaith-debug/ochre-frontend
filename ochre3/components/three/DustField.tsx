"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { generateAllStages } from "./shapes";
import {
  particleFragmentShader,
  particleVertexShader,
} from "./particleShader";
import { PALETTE } from "@/lib/constants";

// Millions-of-grains impression: high density, small individual size.
// Drop this further on low-power devices if frame time becomes an issue.
const PARTICLE_COUNT =
  typeof window !== "undefined" && window.innerWidth < 768 ? 12000 : 24000;

interface DustFieldProps {
  /** ref whose `.current` is the global scroll progress (0..1) */
  progressRef: React.MutableRefObject<number>;
  /** which slice of overall scroll progress maps to the 5-stage morph */
  rangeStart?: number;
  rangeEnd?: number;
}

export default function DustField({
  progressRef,
  rangeStart = 0,
  rangeEnd = 0.55,
}: DustFieldProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const { geometry, uniforms } = useMemo(() => {
    const stages = generateAllStages(PARTICLE_COUNT);
    const geom = new THREE.BufferGeometry();

    // Base position attribute (required by three) mirrors the dust stage;
    // the shader overrides it using the aDust/aSand/... attributes.
    geom.setAttribute("position", new THREE.BufferAttribute(stages.dust, 3));
    geom.setAttribute("aDust", new THREE.BufferAttribute(stages.dust, 3));
    geom.setAttribute("aSand", new THREE.BufferAttribute(stages.sand, 3));
    geom.setAttribute("aClay", new THREE.BufferAttribute(stages.clay, 3));
    geom.setAttribute("aArch", new THREE.BufferAttribute(stages.architecture, 3));
    geom.setAttribute("aLogo", new THREE.BufferAttribute(stages.intelligence, 3));

    const randoms = new Float32Array(PARTICLE_COUNT);
    const randoms2 = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      randoms[i] = Math.random();
      randoms2[i] = Math.random();
    }
    geom.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
    geom.setAttribute("aRandom2", new THREE.BufferAttribute(randoms2, 1));

    const uniforms = {
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1 },
      uBaseSize: { value: 15 },
      uColorDust: { value: new THREE.Color(PALETTE.stone) },
      uColorOchre: { value: new THREE.Color(PALETTE.ochre) },
      uColorIvory: { value: new THREE.Color(PALETTE.ivory) },
      uColorHighlight: { value: new THREE.Color("#FFE7BE") },
    };

    return { geometry: geom, uniforms };
  }, []);

  useFrame((state) => {
    const raw = progressRef.current;
    const local = THREE.MathUtils.clamp(
      (raw - rangeStart) / (rangeEnd - rangeStart),
      0,
      1
    );
    if (materialRef.current) {
      materialRef.current.uniforms.uProgress.value = local * 4;
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (groupRef.current) {
      // Slow ambient rotation, easing to a near-still resting pose once
      // the mark has fully resolved.
      const settle = 1 - THREE.MathUtils.smoothstep(local, 0.85, 1);
      groupRef.current.rotation.y +=
        (0.0009 + settle * 0.0016) * state.clock.getDelta() * 60;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.06) * 0.05;
    }
  });

  const scale = Math.min(viewport.width / 6, 1.15);

  return (
    <group ref={groupRef} scale={scale}>
      <points ref={pointsRef} geometry={geometry}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          depthTest
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
