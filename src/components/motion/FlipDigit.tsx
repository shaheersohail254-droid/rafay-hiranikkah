"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface FlipDigitProps {
  value: number;
  label: string;
  pad?: number;
}

/**
 * Split-flap inspired arched tile with tactile 3D digit flip animation.
 */
export function FlipDigit({ value, label, pad = 2 }: FlipDigitProps) {
  const formatted = String(Math.max(0, value)).padStart(pad, "0");
  const [prev, setPrev] = useState(formatted);

  useEffect(() => {
    if (formatted !== prev) {
      const id = setTimeout(() => setPrev(formatted), 380);
      return () => clearTimeout(id);
    }
  }, [formatted, prev]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative w-[60px] min-[375px]:w-[68px] sm:w-[82px] md:w-[94px] h-[74px] min-[375px]:h-[82px] sm:h-[96px] md:h-[110px] rounded-t-[34px] md:rounded-t-[44px] rounded-b-xl border border-[var(--gold)]/45 overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.35)]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,248,232,0.12) 0%, rgba(255,248,232,0.04) 49%, rgba(12,10,18,0.35) 50%, rgba(255,248,232,0.07) 100%)",
          perspective: "480px",
        }}
      >
        {/* Split-flap middle hinge line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-px bg-[var(--gold)]/30 z-20"
        />

        {/* Subtle inner gold arch hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-1 rounded-t-[30px] rounded-b-lg border border-[var(--gold-light)]/20 pointer-events-none z-20"
        />

        <div className="relative w-full h-full flex items-center justify-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={formatted}
              initial={{ rotateX: -72, opacity: 0.25, y: -6 }}
              animate={{ rotateX: 0, opacity: 1, y: 0 }}
              exit={{ rotateX: 72, opacity: 0, y: 6 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "50% 50%", backfaceVisibility: "hidden" }}
              className="font-serif text-[32px] md:text-[38px] font-semibold tracking-wider gold-foil-static tabular-nums leading-none pt-1"
            >
              {formatted}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <span className="text-[10px] uppercase tracking-[0.26em] text-[var(--gold-light)]/90 font-semibold">
        {label}
      </span>
    </div>
  );
}
