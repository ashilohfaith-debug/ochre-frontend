"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost";
  className?: string;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setOffset({ x: x * 0.25, y: y * 0.35 });
  }

  function handleLeave() {
    setOffset({ x: 0, y: 0 });
  }

  const classes = cn(
    "relative inline-flex items-center justify-center rounded-full px-8 py-4 font-display text-sm font-semibold tracking-wide transition-shadow duration-500 ease-premium",
    variant === "solid"
      ? "bg-ochre-gradient text-charcoal shadow-[0_0_0_0_rgba(198,134,43,0)] hover:shadow-[0_0_36px_4px_rgba(198,134,43,0.35)]"
      : "border border-stone/50 text-ivory hover:border-ochre-light/70 hover:text-ochre-light",
    className
  );

  const content = (
    <motion.span
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      className="inline-block"
    >
      {children}
    </motion.span>
  );

  const sharedProps = {
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    className: classes,
    "data-cursor": "link",
  };

  if (href) {
    return (
      <a ref={ref as React.RefObject<HTMLAnchorElement>} href={href} {...sharedProps}>
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      type="button"
      {...sharedProps}
    >
      {content}
    </button>
  );
}
