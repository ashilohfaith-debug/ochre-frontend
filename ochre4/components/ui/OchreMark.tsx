"use client";

import { motion } from "framer-motion";

export default function OchreMark({ size = 96 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <motion.circle
        cx="60"
        cy="60"
        r="46"
        stroke="url(#ochreRing)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="8 10"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "60px 60px" }}
      />
      <circle cx="60" cy="60" r="34" stroke="#8A5A3B" strokeWidth="1" opacity="0.4" />
      <motion.circle
        cx="60"
        cy="60"
        r="14"
        fill="url(#ochreCore)"
        initial={{ scale: 0.9, opacity: 0.8 }}
        animate={{ scale: [0.9, 1.05, 0.9], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "60px 60px" }}
      />
      <defs>
        <linearGradient id="ochreRing" x1="0" y1="0" x2="120" y2="120">
          <stop offset="0%" stopColor="#D9A254" />
          <stop offset="100%" stopColor="#5F3D28" />
        </linearGradient>
        <radialGradient id="ochreCore" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#F7F3EC" />
          <stop offset="100%" stopColor="#C6862B" />
        </radialGradient>
      </defs>
    </svg>
  );
}
