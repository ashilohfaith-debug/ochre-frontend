"use client";

import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-charcoal px-6 py-32 md:py-44">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-16 max-w-xl">
          <span className="text-xs font-medium uppercase tracking-[0.35em] text-ochre-light">
            Customers
          </span>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tightest text-ivory md:text-5xl">
            Teams who've stopped fighting their data.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <GlassCard className="flex h-full flex-col justify-between">
                <p className="font-display text-lg leading-snug text-ivory/90">
                  "{t.quote}"
                </p>
                <div className="mt-8">
                  <p className="text-sm font-semibold text-ivory">{t.name}</p>
                  <p className="text-xs text-stone-light">{t.role}</p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
