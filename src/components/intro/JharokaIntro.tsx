"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import type { InviteConfig } from "@/config/invite";
import { IMAGE_BLURS } from "@/lib/image-blur";
import {
  ensureGsapRegistered,
  gsap,
  useGSAP,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { Lantern } from "@/components/ornaments/Lantern";
import { JaaliPattern } from "@/components/ornaments/Jaali";
import { GoldDust } from "@/components/effects/GoldDust";
import { playIntroChime } from "@/lib/audio";

interface IntroComponentProps {
  config: InviteConfig;
  onStartOpen: () => void;
  onComplete: () => void;
}

export function JharokaIntro({
  config,
  onStartOpen,
  onComplete,
}: IntroComponentProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const leftShadowRef = useRef<HTMLDivElement>(null);
  const rightShadowRef = useRef<HTMLDivElement>(null);
  const seamGlowRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const leftLanternRef = useRef<HTMLDivElement>(null);
  const rightLanternRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const [opening, setOpening] = useState(false);

  // Idle animations: swaying lanterns + sweeping gold sheen across the carved arch
  useGSAP(
    () => {
      ensureGsapRegistered();
      if (prefersReducedMotion()) return;

      if (leftLanternRef.current && rightLanternRef.current) {
        gsap.to(leftLanternRef.current, {
          rotation: 3.5,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: EASE.sineInOut,
          transformOrigin: "50% 0%",
        });
        gsap.to(rightLanternRef.current, {
          rotation: -3.5,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: EASE.sineInOut,
          transformOrigin: "50% 0%",
        });
      }

      if (sheenRef.current) {
        gsap.fromTo(
          sheenRef.current,
          { xPercent: -120, opacity: 0 },
          {
            xPercent: 160,
            opacity: 0.65,
            duration: 2.3,
            repeat: -1,
            repeatDelay: 3.5,
            ease: EASE.power4InOut,
          }
        );
      }
    },
    { scope: rootRef }
  );

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onStartOpen();
    if (config.features.music.enabled) {
      playIntroChime();
    }

    if (prefersReducedMotion()) {
      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.5,
        onComplete,
      });
      return;
    }

    const tl = gsap.timeline({
      onComplete,
    });

    // 1. Hide prompt & unlatch center seal with warm seam light spilling through
    tl.to(promptRef.current, {
      opacity: 0,
      y: 10,
      duration: 0.4,
      ease: EASE.expoOut,
    })
      .to(
        seamGlowRef.current,
        {
          opacity: 1,
          scaleX: 2.2,
          duration: 0.5,
          ease: EASE.expoOut,
        },
        0.05
      )
      // 2. Swing both carved Mughal palace doors inward in real 3D perspective
      .to(
        leftDoorRef.current,
        {
          rotateY: -106,
          duration: 1.6,
          ease: EASE.power4InOut,
        },
        0.3
      )
      .to(
        rightDoorRef.current,
        {
          rotateY: 106,
          duration: 1.6,
          ease: EASE.power4InOut,
        },
        0.3
      )
      .to(
        [leftShadowRef.current, rightShadowRef.current],
        {
          opacity: 0.6,
          duration: 1.2,
          ease: EASE.power3Out,
        },
        0.4
      )
      // 3. Warm golden light & god-rays spill through the doorway
      .to(
        glowRef.current,
        {
          opacity: 1,
          scale: 1.35,
          duration: 1.3,
          ease: EASE.expoOut,
        },
        0.55
      )
      .to(
        raysRef.current,
        {
          opacity: 0.95,
          scale: 1.25,
          duration: 1.35,
          ease: EASE.expoOut,
        },
        0.6
      )
      // 4. Camera pushes through the doorway into the invitation
      .to(
        cameraRef.current,
        {
          scale: 1.48,
          duration: 1.5,
          ease: EASE.power4InOut,
        },
        1.25
      )
      .to(
        rootRef.current,
        {
          opacity: 0,
          filter: "blur(5px)",
          duration: 0.95,
          ease: EASE.power3Out,
        },
        1.95
      );
  };

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={0}
      aria-label={`${config.copy.introPrompt}. ${config.couple.groom.fullName} and ${config.couple.bride.fullName}`}
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpen();
        }
      }}
      className="relative w-full h-[100dvh] flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none focus:outline-none px-3 sm:px-6"
      style={{ backgroundColor: "var(--bg)" }}
    >
      {/* Subtle Islamic lattice & cotton-paper texture */}
      <div className="pointer-events-none absolute inset-0 opacity-65">
        <JaaliPattern className="w-full h-full" idPrefix="intro-jaali" />
      </div>
      <div className="pointer-events-none absolute inset-0 paper-grain" />

      {/* Responsive Camera Wrapper for any phone, tablet, or desktop */}
      <div
        ref={cameraRef}
        className="relative w-full max-w-[min(92vw,440px)] sm:max-w-[460px] lg:max-w-[min(40vw,500px)] h-[min(88dvh,760px)] flex flex-col items-center justify-center will-change-transform"
      >
        {/* Swaying Hanging Brass Lanterns */}
        <div
          ref={leftLanternRef}
          className="pointer-events-none absolute -top-2 left-2 sm:left-4 w-9 sm:w-11 z-30"
        >
          <Lantern className="w-full h-auto" />
        </div>
        <div
          ref={rightLanternRef}
          className="pointer-events-none absolute -top-2 right-2 sm:right-4 w-9 sm:w-11 z-30"
        >
          <Lantern className="w-full h-auto" />
        </div>

        {/* Carved Mughal Arch Frame */}
        <div className="relative w-full h-[min(68dvh,600px)] min-h-[360px] flex items-center justify-center">
          {/* Outer Sculpted Gold & Stone Arch Bezel */}
          <div
            className="relative w-full h-full rounded-t-[200px] rounded-b-2xl p-[9px] sm:p-[11px] shadow-[0_28px_72px_-16px_rgba(38,28,14,0.45)] overflow-hidden"
            style={{
              background:
                "linear-gradient(155deg, #D9BF84 0%, var(--gold) 36%, #6B5022 72%, #E6CD92 100%)",
            }}
          >
            {/* Moving Gold Sheen Sweep across Arch */}
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 gold-sheen-band z-30"
            />

            {/* Inner Doorway Cavity */}
            <div
              className="relative w-full h-full rounded-t-[192px] rounded-b-xl overflow-hidden border border-[#5A421C]/50 shadow-inner"
              style={{
                backgroundColor: "#261E14",
                perspective: "1200px",
              }}
            >
              {/* Courtyard Revealed Behind the Carved Doors */}
              <div className="absolute inset-0">
                <Image
                  src={config.images.introCourtyard}
                  alt="Glowing Mughal courtyard beyond the palace doors"
                  fill
                  priority
                  sizes="(max-width: 640px) 92vw, 460px"
                  placeholder="blur"
                  blurDataURL={IMAGE_BLURS.introCourtyard}
                  className="object-cover"
                />
                {/* Radial warm golden light spill */}
                <div
                  ref={glowRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(255,244,210,0.95) 0%, rgba(230,205,146,0.45) 38%, transparent 72%)",
                  }}
                />
                {/* God rays */}
                <div
                  ref={raysRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[140%] h-[80%] opacity-0 blur-2xl"
                  style={{
                    background:
                      "conic-gradient(from 165deg at 50% 10%, transparent 0deg, rgba(255,246,216,0.85) 18deg, transparent 36deg, rgba(230,205,146,0.7) 52deg, transparent 70deg)",
                  }}
                />
              </div>

              {/* Realistic Carved Mughal Palace Double Doors */}
              <div
                className="relative z-10 w-full h-full flex"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* LEFT CARVED DOOR LEAF */}
                <div
                  ref={leftDoorRef}
                  className="relative w-1/2 h-full origin-left overflow-hidden will-change-transform"
                  style={{
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                    boxShadow: "inset -3px 0 10px rgba(35,24,10,0.35)",
                  }}
                >
                  <Image
                    src={config.images.doorLeft}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 640px) 46vw, 230px"
                    className="object-cover object-right"
                  />
                  {/* Tactile center meeting edge bevel */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-[#3A2B18]/40 via-[#1E1409]/65 to-[#3A2B18]/40"
                  />
                  {/* Dynamic shading overlay as door swings */}
                  <div
                    ref={leftShadowRef}
                    className="pointer-events-none absolute inset-0 bg-black/55 opacity-0"
                  />
                </div>

                {/* RIGHT CARVED DOOR LEAF */}
                <div
                  ref={rightDoorRef}
                  className="relative w-1/2 h-full origin-right overflow-hidden will-change-transform"
                  style={{
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                    boxShadow: "inset 3px 0 10px rgba(35,24,10,0.35)",
                  }}
                >
                  <Image
                    src={config.images.doorRight}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 640px) 46vw, 230px"
                    className="object-cover object-left"
                  />
                  {/* Tactile center meeting edge bevel */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-[#3A2B18]/40 via-[#1E1409]/65 to-[#3A2B18]/40"
                  />
                  {/* Dynamic shading overlay */}
                  <div
                    ref={rightShadowRef}
                    className="pointer-events-none absolute inset-0 bg-black/55 opacity-0"
                  />
                </div>
              </div>

              {/* Warm golden light beam peeking through the center seam */}
              <div
                ref={seamGlowRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-2 z-20 opacity-0 blur-[3px]"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 5%, #FFF4D2 50%, transparent 95%)",
                }}
              />
            </div>
          </div>

          {/* Floating Gold Dust inside light beam */}
          <GoldDust density="medium" className="z-20" />
        </div>

        {/* Tap to Open Prompt */}
        <div
          ref={promptRef}
          className="mt-4 sm:mt-5 text-center z-30 flex flex-col items-center gap-1"
        >
          <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--gold-dark)] font-semibold animate-pulse">
            {config.copy.introPrompt}
          </span>
          <span className="text-[11px] italic font-medium text-[var(--muted)]">
            {config.couple.groom.firstName} &amp; {config.couple.bride.firstName} ·{" "}
            {config.events[0]?.displayDate}
          </span>
        </div>
      </div>
    </div>
  );
}
