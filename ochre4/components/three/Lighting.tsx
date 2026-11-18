"use client";

import { PALETTE } from "@/lib/constants";

export default function Lighting() {
  return (
    <>
      <ambientLight intensity={0.35} color={PALETTE.sand} />
      {/* Warm key light, low angle like late-afternoon sun */}
      <directionalLight
        position={[4, 2.2, 3]}
        intensity={2.1}
        color={PALETTE.ochreLight}
      />
      {/* Cool-ish fill from the opposite side to keep shadows readable */}
      <directionalLight
        position={[-5, -1, -2]}
        intensity={0.4}
        color={PALETTE.stone}
      />
      {/* Soft rim light behind, for depth separation */}
      <pointLight position={[0, 3, -4]} intensity={0.6} color={PALETTE.ivory} />
    </>
  );
}
