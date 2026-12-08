"use client";

import React from "react";
import { motion } from "motion/react";

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
  title: string;
}

export function MusicToggle({ isPlaying, onToggle, title }: MusicToggleProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.92 }}
      aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
      aria-pressed={isPlaying}
      title={isPlaying ? `Pause: ${title}` : `Play: ${title}`}
      className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full flex items-center justify-center border border-[var(--gold)]/65 shadow-[0_8px_24px_rgba(45,34,18,0.22)] backdrop-blur-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-light)]"
      style={{
        background:
          "linear-gradient(135deg, color-mix(in srgb, var(--surface) 88%, transparent), color-mix(in srgb, var(--bg-2) 92%, transparent))",
      }}
    >
      {/* Subtle rotating gold halo when playing */}
      {isPlaying && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-[var(--gold-light)]/60 animate-ping opacity-25"
        />
      )}

      {/* Equaliser bars */}
      <span className="flex items-end gap-[3px] h-4" aria-hidden="true">
        {[0.55, 1, 0.72, 0.9].map((maxH, idx) => (
          <motion.span
            key={idx}
            className="w-[2.5px] rounded-full bg-[var(--gold-dark)]"
            animate={
              isPlaying
                ? {
                    height: ["5px", `${Math.round(maxH * 15)}px`, "6px"],
                  }
                : { height: "5px" }
            }
            transition={
              isPlaying
                ? {
                    duration: 0.7 + idx * 0.14,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  }
                : { duration: 0.25 }
            }
          />
        ))}
      </span>
    </motion.button>
  );
}
