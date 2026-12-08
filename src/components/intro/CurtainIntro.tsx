"use client";

import React, { useRef, useState } from "react";
import type { InviteConfig } from "@/config/invite";
import {
  ensureGsapRegistered,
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

export function CurtainIntro({ config, onStartOpen, onComplete }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const valanceRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const shockwaveRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);

  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    ensureGsapRegistered();
    setOpening(true);
    onStartOpen();
    if (config.features.music.enabled) playIntroChime();

    if (prefersReducedMotion()) {
      gsap.to(rootRef.current, { opacity: 0, duration: 0.45, onComplete });
      return;
    }

    const tl = gsap.timeline({ onComplete });

    // 1. Gold shockwave ring + wax seal pops
    tl.to(promptRef.current, { opacity: 0, duration: 0.35 })
      .fromTo(
        shockwaveRef.current,
        { scale: 0.6, opacity: 0.9 },
        { scale: 2.6, opacity: 0, duration: 0.85, ease: EASE.expoOut },
        0.05
      )
      .to(
        sealRef.current,
        {
          scale: 1.25,
          opacity: 0,
          duration: 0.5,
          ease: EASE.expoOut,
        },
        0.08
      )
      // 2. Curtains gather & sweep outward with believable fold bunching & overshoot
      .to(
        leftCurtainRef.current,
        {
          xPercent: -86,
          scaleX: 0.58,
          skewY: 2.5,
          duration: 1.75,
          ease: "elastic.out(0.95, 0.72)",
        },
        0.25
      )
      .to(
        rightCurtainRef.current,
        {
          xPercent: 86,
          scaleX: 0.58,
          skewY: -2.5,
          duration: 1.75,
          ease: "elastic.out(0.95, 0.72)",
        },
        0.25
      )
      // 3. Scalloped valance lifts + stage spotlight sweeps
      .to(
        valanceRef.current,
        {
          yPercent: -115,
          duration: 1.15,
          ease: EASE.power4InOut,
        },
        0.45
      )
      .fromTo(
        spotlightRef.current,
        { opacity: 0, scale: 0.7 },
        { opacity: 1, scale: 1.2, duration: 1.1, ease: EASE.expoOut },
        0.55
      )
      .to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.85,
          ease: EASE.power3Out,
        },
        1.75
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
      className="relative w-full h-[100dvh] overflow-hidden cursor-pointer select-none flex items-center justify-center focus:outline-none"
      style={{ backgroundColor: "var(--bg)" }}
    >
      {/* Revealed Spotlight Preview Behind Curtains */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(230,205,146,0.35) 0%, var(--bg) 68%)",
        }}
      >
        <p className="font-script text-5xl gold-foil-text leading-tight">
          {config.couple.groom.firstName} &amp; {config.couple.bride.firstName}
        </p>
      </div>

      {/* Left Velvet Curtain */}
      <div
        ref={leftCurtainRef}
        className="absolute inset-y-0 left-0 w-1/2 origin-left z-10 shadow-[12px_0_32px_rgba(0,0,0,0.45)]"
        style={{
          background:
            "repeating-linear-gradient(90deg, #2D1820 0px, #4A2330 22px, #211016 44px, #3B1C27 64px)",
          borderRight: "3px solid var(--gold)",
        }}
      >
        {/* Gold fringe edge */}
        <div
          aria-hidden="true"
          className="absolute right-0 inset-y-0 w-2 opacity-80"
          style={{
            background:
              "repeating-linear-gradient(180deg, var(--gold-light) 0 4px, var(--gold-dark) 4px 8px)",
          }}
        />
      </div>

      {/* Right Velvet Curtain */}
      <div
        ref={rightCurtainRef}
        className="absolute inset-y-0 right-0 w-1/2 origin-right z-10 shadow-[-12px_0_32px_rgba(0,0,0,0.45)]"
        style={{
          background:
            "repeating-linear-gradient(90deg, #3B1C27 0px, #211016 20px, #4A2330 42px, #2D1820 64px)",
          borderLeft: "3px solid var(--gold)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute left-0 inset-y-0 w-2 opacity-80"
          style={{
            background:
              "repeating-linear-gradient(180deg, var(--gold-light) 0 4px, var(--gold-dark) 4px 8px)",
          }}
        />
      </div>

      {/* Scalloped Top Valance */}
      <div
        ref={valanceRef}
        className="pointer-events-none absolute top-0 inset-x-0 h-20 z-20 flex"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 h-full rounded-b-full border-b-2 border-[var(--gold-light)] shadow-lg"
            style={{
              background:
                "linear-gradient(180deg, #211016 0%, #4A2330 85%, #2D1820 100%)",
            }}
          />
        ))}
      </div>

      <GoldDust density="low" className="z-20" />

      {/* Center Wax Seal Medallion & Shockwave */}
      <div className="relative z-30 flex flex-col items-center justify-center gap-5">
        <div className="relative flex items-center justify-center">
          <div
            ref={shockwaveRef}
            aria-hidden="true"
            className="absolute w-32 h-32 rounded-full border-2 border-[var(--gold-light)] opacity-0"
          />
          <div
            ref={sealRef}
            className="w-28 h-28 rounded-full border-2 border-[var(--gold-light)] flex items-center justify-center shadow-[0_14px_40px_rgba(0,0,0,0.5)]"
            style={{
              background:
                "radial-gradient(circle at 32% 32%, var(--gold-light), var(--gold) 58%, var(--gold-dark) 100%)",
            }}
          >
            <div className="rounded-full bg-[var(--surface)]/95 p-1">
              <Monogram
                text={config.couple.monogram}
                size={84}
                idPrefix="curtain-seal"
              />
            </div>
          </div>
        </div>

        <div ref={promptRef} className="text-center">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[var(--gold-light)] font-medium animate-pulse">
            {config.copy.introPrompt}
          </p>
        </div>
      </div>
    </div>
  );
}
