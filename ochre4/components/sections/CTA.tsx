"use client";

import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import OchreMark from "@/components/ui/OchreMark";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden bg-charcoal px-6 py-32 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-sunlight-fade"
      />
      <Reveal className="flex flex-col items-center">
        <OchreMark size={88} />
        <h2 className="mt-10 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tightest text-ivory text-balance md:text-6xl">
          Matter, resolved into intelligence.
        </h2>
        <p className="mt-6 max-w-md text-balance text-sand-dark">
          Start with whatever raw data you have. ochre will help you shape
          the rest.
        </p>
        <div className="mt-10">
          <MagneticButton href="#hero">Start building</MagneticButton>
        </div>
      </Reveal>
    </section>
  );
}
