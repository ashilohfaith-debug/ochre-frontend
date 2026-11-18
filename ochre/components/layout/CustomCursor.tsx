"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A small ochre dot that trails the pointer with spring easing, and
 * grows softly over anything with [data-cursor="link"]. Disabled on
 * touch devices and when reduced motion is requested.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isTouch || reduced) return;
    setEnabled(true);

    let x = 0,
      y = 0;
    let tx = 0,
      ty = 0;

    function handleMove(e: PointerEvent) {
      tx = e.clientX;
      ty = e.clientY;
    }

    function handleOver(e: PointerEvent) {
      const target = e.target as HTMLElement;
      setHovering(!!target.closest('[data-cursor="link"]'));
    }

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerover", handleOver);

    let raf: number;
    function tick() {
      x = x + (tx - x) * 0.18;
      y = y + (ty - y) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2"
      style={{ willChange: "transform" }}
    >
      <div
        className="rounded-full bg-ochre transition-[width,height,opacity] duration-300 ease-premium"
        style={{
          width: hovering ? 48 : 10,
          height: hovering ? 48 : 10,
          opacity: hovering ? 0.18 : 0.85,
        }}
      />
    </div>
  );
}
