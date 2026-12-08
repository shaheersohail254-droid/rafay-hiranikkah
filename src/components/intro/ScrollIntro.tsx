"use client";

import React, { useRef, useState } from "react";
import type { InviteConfig } from "@/config/invite";
import { gsap, EASE, prefersReducedMotion } from "@/lib/animations/gsap";
import { Monogram } from "@/components/ornaments/Monogram";
import { GoldDust } from "@/components/effects/GoldDust";
import { playIntroChime } from "@/lib/audio";

interface Props {
  config: InviteConfig;
  onStartOpen: () => void;
  onComplete: () => void;
}

export function ScrollIntro({ config, onStartOpen, onComplete }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const topRodRef = useRef<HTMLDivElement>(null);
  const bottomRodRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const bismillahRef = useRef<HTMLParagraphElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);

  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onStartOpen();
    if (config.features.music.enabled) playIntroChime();

    if (prefersReducedMotion()) {
      gsap.to(rootRef.current, { opacity: 0, duration: 0.45, onComplete });
      return;
    }

    const tl = gsap.timeline({ onComplete });

    // 1. Unroll rods vertically while revealing parchment mask
    tl.to(promptRef.current, { opacity: 0, duration: 0.3 })
      .to(
        topRodRef.current,
        { y: -165, duration: 1.35, ease: EASE.power4InOut },
        0.1
      )
      .to(
        bottomRodRef.current,
        { y: 165, duration: 1.35, ease: EASE.power4InOut },
        0.1
      )
      .fromTo(
        paperRef.current,
        { clipPath: "inset(48% 0% 48% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.35,
          ease: EASE.power4InOut,
        },
        0.1
      )
      // 2. Ink-writing RTL sweep for Bismillah
      .fromTo(
        bismillahRef.current,
        { clipPath: "inset(0% 0% 0% 100%)", opacity: 0.2 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.15,
          ease: EASE.expoOut,
        },
        0.65
      )
      .fromTo(
        contentRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.9, ease: EASE.expoOut },
        1.15
      )
      .to(
        rootRef.current,
        {
          opacity: 0,
          scale: 1.08,
          duration: 0.85,
          ease: EASE.power3Out,
        },
        2.35
      );
  };

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={0}
      aria-label={config.copy.introPrompt}
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpen();
        }
      }}
      className="relative w-full h-[100dvh] flex flex-col items-center justify-center px-6 overflow-hidden cursor-pointer select-none focus:outline-none"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="pointer-events-none absolute inset-0 paper-grain" />
      <GoldDust density="low" />

      <div className="relative w-full max-w-[340px] h-[380px] flex items-center justify-center">
        {/* Unrolling Parchment */}
        <div
          ref={paperRef}
          className="relative w-[88%] h-[340px] rounded-sm border-x border-[var(--gold)]/45 shadow-[0_18px_50px_rgba(45,34,18,0.2)] flex flex-col items-center justify-center px-6 text-center"
          style={{
            background:
              "linear-gradient(180deg, var(--bg-2) 0%, var(--surface) 50%, var(--bg-2) 100%)",
            clipPath: "inset(48% 0% 48% 0%)",
          }}
        >
          <p
            ref={bismillahRef}
            lang="ar"
            dir="rtl"
            className="arabic-script text-2xl gold-foil-text mb-4"
          >
            {config.islamic.bismillah}
          </p>
          <div ref={contentRef} className="opacity-0 flex flex-col items-center gap-2">
            <Monogram
              text={config.couple.monogram}
              size={76}
              idPrefix="scroll-mono"
            />
            <p className="font-script text-4xl text-[var(--ink)] mt-2">
              {config.couple.groom.firstName} &amp; {config.couple.bride.firstName}
            </p>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--muted)]">
              {config.events[0]?.displayDate}
            </p>
          </div>
        </div>

        {/* Top Gold Scroll Rod */}
        <div
          ref={topRodRef}
          className="absolute top-1/2 -translate-y-4 w-full h-4 rounded-full z-20 shadow-md flex items-center justify-between"
          style={{
            background:
              "linear-gradient(180deg, var(--gold-light), var(--gold) 55%, var(--gold-dark))",
          }}
        >
          <span className="w-6 h-6 -ml-2 rounded-full bg-[var(--gold-dark)] border border-[var(--gold-light)]" />
          <span className="w-6 h-6 -mr-2 rounded-full bg-[var(--gold-dark)] border border-[var(--gold-light)]" />
        </div>

        {/* Bottom Gold Scroll Rod */}
        <div
          ref={bottomRodRef}
          className="absolute top-1/2 translate-y-1 w-full h-4 rounded-full z-20 shadow-md flex items-center justify-between"
          style={{
            background:
              "linear-gradient(180deg, var(--gold-light), var(--gold) 55%, var(--gold-dark))",
          }}
        >
          <span className="w-6 h-6 -ml-2 rounded-full bg-[var(--gold-dark)] border border-[var(--gold-light)]" />
          <span className="w-6 h-6 -mr-2 rounded-full bg-[var(--gold-dark)] border border-[var(--gold-light)]" />
        </div>
      </div>

      <div ref={promptRef} className="mt-10 text-center">
        <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--gold-dark)] font-medium animate-pulse">
          {config.copy.introPrompt}
        </p>
      </div>
    </div>
  );
}
