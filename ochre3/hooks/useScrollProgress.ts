"use client";

import { useEffect, useRef } from "react";

/**
 * Subscribes to the `lenis-scroll` event and keeps a ref of the latest
 * scroll progress (0–1 across the full document) without triggering
 * React re-renders — consumers (e.g. R3F components) read `.current`
 * inside their own render loop (useFrame).
 */
export function useScrollProgressRef() {
  const progressRef = useRef(0);
  const scrollRef = useRef(0);

  useEffect(() => {
    function handleScroll(e: Event) {
      const detail = (e as CustomEvent).detail;
      progressRef.current = detail.progress;
      scrollRef.current = detail.scroll;
    }
    window.addEventListener("lenis-scroll", handleScroll);

    // Fallback for the very first frame before Lenis emits.
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    progressRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;

    return () => window.removeEventListener("lenis-scroll", handleScroll);
  }, []);

  return { progressRef, scrollRef };
}
