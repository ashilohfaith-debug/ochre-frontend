import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Linear interpolation */
export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Clamp a value between min and max */
export function clamp(value: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Remaps a value from [inMin, inMax] into [0, 1], clamped.
 * Used to derive local stage progress from the global scroll progress.
 */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin = 0,
  outMax = 1
) {
  const t = clamp((value - inMin) / (inMax - inMin), 0, 1);
  return lerp(outMin, outMax, t);
}

/** Smoothstep easing, used to soften morph transitions */
export function smoothstep(t: number) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}
