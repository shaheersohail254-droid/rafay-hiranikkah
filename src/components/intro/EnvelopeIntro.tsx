"use client";

import React, { useRef, useState } from "react";
import type { InviteConfig } from "@/config/invite";
import {
  gsap,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { Monogram } from "@/components/ornaments/Monogram";
import { GoldDust } from "@/components/effects/GoldDust";
import { playIntroChime } from "@/lib/audio";

interface Props {
  config: InviteConfig;
  onStartOpen: () => void;
  onComplete: () => void;
}

export function EnvelopeIntro({ config, onStartOpen, onComplete }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const envRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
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

    // 1. Seal unclasps
    tl.to(promptRef.current, { opacity: 0, duration: 0.3 })
      .to(
        sealRef.current,
        {
          scale: 1.25,
          opacity: 0,
          rotation: 12,
          duration: 0.45,
          ease: EASE.expoOut,
        },
        0.05
      )
      // 2. Top flap opens in 3D
      .to(
        flapRef.current,
        {
          rotateX: 175,
          zIndex: 5,
          duration: 0.95,
          ease: EASE.power4InOut,
        },
        0.25
      )
      // 3. Invitation card glides upward out of envelope
      .to(
        cardRef.current,
        {
          y: -140,
          scale: 1.06,
          duration: 1.05,
          ease: EASE.expoOut,
        },
        0.75
      )
      // 4. Envelope drops away while card expands to fill screen
      .to(
        envRef.current,
        {
          y: 260,
          opacity: 0,
          duration: 0.85,
          ease: EASE.power3Out,
        },
        1.45
      )
      .to(
        cardRef.current,
        {
          y: 0,
          scale: 1.28,
          opacity: 0,
          duration: 0.95,
          ease: EASE.power4InOut,
        },
        1.55
      )
      .to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.4,
        },
        2.15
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

      <div
        className="relative w-full max-w-[360px] h-[250px] flex items-center justify-center"
        style={{ perspective: "1000px" }}
      >
        {/* Sliding Inner Royal Card */}
        <div
          ref={cardRef}
          className="absolute inset-x-4 top-4 bottom-4 rounded-xl border border-[var(--gold)]/65 shadow-xl z-10 flex flex-col items-center justify-center p-5 text-center"
          style={{ backgroundColor: "var(--surface)" }}
        >
          <p className="arabic-script text-lg text-[var(--gold-dark)]" lang="ar" dir="rtl">
            {config.islamic.bismillah}
          </p>
          <p className="font-script text-3xl gold-foil-text mt-2">
            {config.couple.groom.firstName} &amp; {config.couple.bride.firstName}
          </p>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--muted)] mt-2">
            {config.events[0]?.displayDate}
          </p>
        </div>

        {/* Textured Envelope Pocket */}
        <div
          ref={envRef}
          className="relative w-full h-full rounded-xl shadow-[0_24px_64px_rgba(45,34,18,0.28)] border border-[var(--gold)]/55 overflow-visible z-20"
          style={{
            background:
              "linear-gradient(160deg, var(--bg-2) 0%, color-mix(in srgb, var(--gold-light) 35%, var(--bg-2)) 100%)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Gold foil liner triangle */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1/2 opacity-45"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              background:
                "linear-gradient(180deg, var(--gold-light), var(--gold))",
            }}
          />

          {/* Bottom envelope fold */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-xl border-t border-[var(--gold)]/35"
            style={{
              clipPath: "polygon(0 15%, 50% 56%, 100% 15%, 100% 100%, 0 100%)",
              background:
                "linear-gradient(180deg, var(--surface) 0%, var(--bg-2) 100%)",
            }}
          />

          {/* 3D Hinged Top Flap */}
          <div
            ref={flapRef}
            className="absolute inset-x-0 top-0 h-[56%] origin-top z-30"
            style={{
              transformStyle: "preserve-3d",
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              background:
                "linear-gradient(180deg, var(--bg-2) 0%, color-mix(in srgb, var(--gold-light) 25%, var(--surface)) 100%)",
              borderTop: "1px solid var(--gold)",
            }}
          />

          {/* Raised Gold Wax Seal */}
          <div
            ref={sealRef}
            className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-40 rounded-full p-1 shadow-lg border border-[var(--gold-light)]"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, var(--gold-light), var(--gold) 65%, var(--gold-dark))",
            }}
          >
            <div className="rounded-full bg-[var(--surface)]/95">
              <Monogram
                text={config.couple.monogram}
                size={68}
                idPrefix="env-seal"
              />
            </div>
          </div>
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
