"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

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
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <Image
            src="/ochre-mark.png"
            alt="ochre logo"
            width={88}
            height={88}
            className="h-20 w-auto md:h-[88px]"
          />
        </motion.div>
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
