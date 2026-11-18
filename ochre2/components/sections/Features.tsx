"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { FEATURES } from "@/lib/constants";

export default function Features() {
  return (
    <section
      id="features"
      className="relative bg-charcoal px-6 py-32 md:py-44"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-xl">
          <span className="text-xs font-medium uppercase tracking-[0.35em] text-ochre-light">
            Built on first principles
          </span>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tightest text-ivory md:text-5xl">
            Every layer designed the way earth becomes stone.
          </h2>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-5 md:grid-cols-2">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-9"
              >
                <div
                  className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(320px circle at var(--x,50%) var(--y,50%), rgba(198,134,43,0.14), transparent 70%)",
                  }}
                  onMouseMove={(e) => {
                    const el = e.currentTarget;
                    const rect = el.getBoundingClientRect();
                    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
                    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
                  }}
                />
                <span className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-ochre/15 font-mono text-xs text-ochre-light">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-semibold text-ivory">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sand-dark">
                  {feature.body}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
