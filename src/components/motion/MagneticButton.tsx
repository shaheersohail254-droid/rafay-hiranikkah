"use client";

import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { SPRING } from "@/lib/animations/gsap";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  variant?: "primary" | "outline" | "custom";
  fullWidth?: boolean;
  className?: string;
  ariaLabel?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  onClick,
  href,
  target,
  rel,
  type = "button",
  variant = "custom",
  fullWidth = false,
  className = "",
  ariaLabel,
  strength = 0.2,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(
    null
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      key: Date.now(),
    });
  };

  const variantClasses =
    variant === "primary"
      ? "text-[var(--surface)] shadow-[0_10px_26px_-8px_rgba(138,106,50,0.55)] border border-[var(--gold-light)]/40"
      : variant === "outline"
        ? "text-[var(--gold-dark)] border border-[var(--gold)]/60 bg-[var(--bg)]/70 hover:bg-[var(--bg-2)]"
        : "";

  const primaryStyle: React.CSSProperties | undefined =
    variant === "primary"
      ? {
          background:
            "linear-gradient(120deg, var(--gold-dark) 0%, var(--gold) 50%, var(--gold-dark) 100%)",
        }
      : undefined;

  const content = (
    <span className="relative z-10 inline-flex items-center justify-center gap-2">
      {children}
    </span>
  );

  const sharedClass = `relative inline-flex items-center justify-center overflow-hidden select-none cursor-pointer transition-colors ${
    fullWidth ? "w-full" : ""
  } ${variantClasses} ${className}`;

  const rippleEl = ripple && (
    <motion.span
      key={ripple.key}
      initial={{ scale: 0, opacity: 0.48 }}
      animate={{ scale: 4.5, opacity: 0 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="pointer-events-none absolute w-12 h-12 rounded-full -translate-x-1/2 -translate-y-1/2"
      style={{
        left: ripple.x,
        top: ripple.y,
        background:
          "radial-gradient(circle, rgba(255,245,214,0.75) 0%, transparent 70%)",
      }}
    />
  );

  return (
    <motion.div
      ref={ref}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", ...SPRING.magnetic }}
      whileTap={{ scale: 0.975 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      className={fullWidth ? "block w-full" : "inline-block"}
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={onClick}
          style={primaryStyle}
          className={sharedClass}
        >
          {content}
          {rippleEl}
        </a>
      ) : (
        <button
          type={type}
          aria-label={ariaLabel}
          onClick={onClick}
          style={primaryStyle}
          className={sharedClass}
        >
          {content}
          {rippleEl}
        </button>
      )}
    </motion.div>
  );
}
