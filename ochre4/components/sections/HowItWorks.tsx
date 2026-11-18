"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.3"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" ref={ref} className="relative bg-charcoal px-6 py-32 md:py-44">
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-20 max-w-xl">
          <span className="text-xs font-medium uppercase tracking-[0.35em] text-ochre-light">
            How it works
          </span>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tightest text-ivory md:text-5xl">
            A process with the patience of geology.
          </h2>
        </Reveal>

        <div className="relative pl-10 md:pl-14">
          <div className="absolute left-0 top-0 h-full w-px bg-white/10 md:left-1" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-0 top-0 h-full w-px origin-top bg-ochre-gradient md:left-1"
          />

          <div className="flex flex-col gap-16">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.05} className="relative">
                <span className="absolute -left-10 top-1 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-ochre md:-left-14" />
                <span className="font-mono text-xs uppercase tracking-widest text-stone-light">
                  Stage {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ivory md:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-md text-sand-dark">{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
