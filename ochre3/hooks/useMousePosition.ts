"use client";

import { useEffect, useRef } from "react";

/** Tracks pointer position normalized to [-1, 1] on each axis, in a ref. */
export function useMousePositionRef() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    function handleMove(e: PointerEvent) {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return mouse;
}
