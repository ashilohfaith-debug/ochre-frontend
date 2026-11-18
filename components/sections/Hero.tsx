"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { MORPH_STAGES } from "@/lib/constants";

// The Canvas touches window/WebGL — keep it client-only and avoid SSR.
const Scene = dynamic(() => import("@/components/three/Scene"), {
  ssr: false,
});

const STAGE_COPY = [
  {
    line: "",
  },
  {
    line: "Teams stay in sync every step of the way.",
  },
  {
    line: "Every tool works as one.",
  },
  {
    line: "Intelligence that understands context."
  },
  {
    line: "Every build reaches its final, resolved form.",
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      progressRef.current = v;
    });
  }, [scrollYProgress]);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.12], [0, -40]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-[540vh]"
      aria-label="ochre — intelligence emerging from nature"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-charcoal">
        {/* 3D canvas — always behind all content */}
        <div className="absolute inset-0 z-0">
          <Scene progressRef={progressRef} />
        </div>

        {/* Opening statement, fades out early in the scroll */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
        >
          <span className="mb-6 text-xs font-medium uppercase tracking-[0.35em] text-sand-dark">
            Build software without friction
          </span>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tightest text-ivory text-balance sm:text-6xl md:text-7xl">
            To make something
            <br />
            <span className="text-ochre-light">you can build a company on.</span>
          </h1>
          <div className="pointer-events-auto mt-10">
            <MagneticButton href="#features">Enter ochre</MagneticButton>
          </div>
        </motion.div>

        {/* Stage labels for the five-stage transformation — aligned left, bold, white, and larger */}
        {STAGE_COPY.map((stage, i) => {
          const segment = 1 / STAGE_COPY.length;
          const start = i * segment;
          const mid = start + segment * 0.5;
          const end = start + segment;
          const opacity = useTransform(
            scrollYProgress,
            [
              Math.max(0.06, start),
              Math.max(0.07, start + segment * 0.15),
              mid,
              end - segment * 0.12,
            ],
            [0, 1, 1, 0]
          );
          return (
            <motion.div
              style={{ opacity }}
              className="pointer-events-none absolute left-8 bottom-20 z-10 flex max-w-xl flex-col items-start text-left md:left-16 md:bottom-28 lg:left-24"
            >
              <p className="font-display text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
                {stage.line}
              </p>
            </motion.div>
          );
        })}

        {/* Progress rail — all five OCHRE words */}
        <div className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex md:right-10">
          {MORPH_STAGES.map((s, i) => {
            const segment = 1 / MORPH_STAGES.length;
            const start = i * segment;
            const end = start + segment;
            const active = useTransform(
              scrollYProgress,
              i === 0
                ? [0, 0, end - 0.001, end]
                : [start, start + 0.001, end - 0.001, end],
              i === 0 ? [1, 1, 1, 0] : [0, 1, 1, 0]
            );
            return (
              <div key={s.key} className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-widest text-stone-light">
                  {s.label}
                </span>
                <motion.span
                  style={{ opacity: active }}
                  className="block h-1.5 w-1.5 rounded-full bg-ochre"
                />
              </div>
            );
          })}
        </div>

        {/* Bottom gradient fade into next section */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40"
          style={{
            background:
              "linear-gradient(to bottom, transparent, #171410 92%)",
          }}
        />
      </div>
    </section>
  );
}
