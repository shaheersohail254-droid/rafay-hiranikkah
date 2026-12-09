"use client";

import React, { useRef, useSyncExternalStore } from "react";
import type { InviteConfig } from "@/config/invite";
import {
  ensureGsapRegistered,
  gsap,
  useGSAP,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { FlipDigit } from "@/components/motion/FlipDigit";
import { RevealText } from "@/components/motion/RevealText";
import { Stars } from "@/components/effects/Stars";
import { Crescent } from "@/components/ornaments/Crescent";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function calcTimeLeft(targetIso: string, nowMs: number): TimeLeft {
  const diff = new Date(targetIso).getTime() - nowMs;
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, completed: false };
}

function subscribeSeconds(callback: () => void) {
  const id = setInterval(callback, 1000);
  return () => clearInterval(id);
}

const getNowSecond = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => null;

export function Countdown({ config }: { config: InviteConfig }) {
  const sectionRef = useRef<HTMLElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);

  const targetIso = config.events[0]?.date ?? "2027-03-15T15:00:00+05:00";
  const nowSec = useSyncExternalStore(
    subscribeSeconds,
    getNowSecond,
    getServerSnapshot
  );
  const timeLeft =
    nowSec === null ? null : calcTimeLeft(targetIso, nowSec * 1000);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      // Drifting crescent moon across the night sky on scroll
      if (moonRef.current) {
        gsap.fromTo(
          moonRef.current,
          { x: -18, y: 12, rotate: -8 },
          {
            x: 24,
            y: -14,
            rotate: 6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (tilesRef.current) {
        gsap.fromTo(
          tilesRef.current.children,
          { y: 28, opacity: 0, scale: 0.92 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.95,
            stagger: 0.08,
            ease: EASE.expoOut,
            scrollTrigger: {
              trigger: tilesRef.current,
              start: "top 92%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  if (!config.features.countdown) return null;

  return (
    <section
      ref={sectionRef}
      className="relative py-20 px-5 overflow-hidden my-6 rounded-3xl mx-3 border border-[var(--gold)]/35 shadow-[0_24px_64px_rgba(12,10,18,0.28)]"
      style={{
        background:
          "linear-gradient(180deg, var(--night-bg) 0%, var(--night-bg-2) 52%, var(--night-bg) 100%)",
        color: "var(--night-ink)",
      }}
    >
      {/* Twinkling starfield */}
      <Stars />

      {/* Subtle night sky zenith glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[320px] h-[220px] rounded-full blur-3xl opacity-25"
        style={{
          background:
            "radial-gradient(circle, var(--gold-light), transparent 70%)",
        }}
      />

      {/* Drifting Crescent Moon */}
      <div
        ref={moonRef}
        className="relative z-10 flex justify-center mb-4 will-change-transform"
      >
        <Crescent className="w-11 h-11 opacity-90" />
      </div>

      <div className="relative z-10 max-w-[440px] sm:max-w-[600px] lg:max-w-[760px] mx-auto text-center">
        <RevealText
          as="p"
          split="lines"
          className="text-[10px] uppercase tracking-[0.32em] text-[var(--gold-light)]/90 font-semibold mb-2"
        >
          {config.copy.countdownEyebrow}
        </RevealText>
        <RevealText
          as="h2"
          split="words"
          className="font-serif text-[clamp(1.75rem,6vw,2.15rem)] font-semibold text-[var(--night-ink)] mb-8"
        >
          {config.copy.countdownHeading}
        </RevealText>

        {timeLeft?.completed ? (
          <div className="py-6 px-4 rounded-2xl border border-[var(--gold)]/40 bg-white/5 backdrop-blur-sm">
            <p className="font-script text-3xl gold-foil-text mb-2">
              {config.copy.countdownCompleted}
            </p>
            <p className="text-sm text-[var(--night-ink)]/80 italic">
              {config.copy.countdownCompletedSub}
            </p>
          </div>
        ) : (
          <div
            ref={tilesRef}
            className="flex items-center justify-center gap-2.5 sm:gap-4 lg:gap-6"
          >
            <FlipDigit
              value={timeLeft?.days ?? 0}
              label="Days"
              pad={timeLeft && timeLeft.days >= 100 ? 3 : 2}
            />
            <FlipDigit value={timeLeft?.hours ?? 0} label="Hours" />
            <FlipDigit value={timeLeft?.minutes ?? 0} label="Mins" />
            <FlipDigit value={timeLeft?.seconds ?? 0} label="Secs" />
          </div>
        )}

        <p className="mt-7 text-[11px] uppercase tracking-[0.26em] text-[var(--gold-light)] font-semibold">
          {config.events[0]?.displayDate}
        </p>
      </div>
    </section>
  );
}
