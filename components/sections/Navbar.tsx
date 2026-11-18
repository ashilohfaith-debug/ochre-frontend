"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { NAV_LINKS } from "@/lib/constants";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll(e: Event) {
      const detail = (e as CustomEvent).detail;
      setScrolled(detail.scroll > 40);
    }
    window.addEventListener("lenis-scroll", onScroll);
    return () => window.removeEventListener("lenis-scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-6 py-3 transition-all duration-500 ease-premium ${
          scrolled
            ? "border-white/10 bg-charcoal/70 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a
          href="#hero"
          data-cursor="link"
          className="flex items-center gap-2.5"
        >
          <Image
            src="/ochre-mark.png"
            alt=""
            aria-hidden="true"
            width={30}
            height={28}
            className="h-6 w-auto md:h-7"
            priority
          />
          <span className="font-display text-lg font-bold tracking-tight text-ivory">
            ochre.
          </span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor="link"
              className="text-sm text-sand-dark transition-colors hover:text-ivory"
            >
              {link.label}
            </a>
          ))}
        </div>
        <MagneticButton href="#cta" variant="ghost" className="px-5 py-2 text-xs">
          Get started
        </MagneticButton>
      </nav>
    </motion.header>
  );
}
