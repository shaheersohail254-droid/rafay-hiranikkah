"use client";

import React, { useRef } from "react";
import {
  ensureGsapRegistered,
  gsap,
  useGSAP,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations/gsap";

interface GoldShimmerProps {
  children: React.ReactNode;
  className?: string;
  repeatDelay?: number;
}

export function GoldShimmer({
  children,
  className = "",
  repeatDelay = 5.8,
}: GoldShimmerProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const wrap = wrapRef.current;
      const sheen = sheenRef.current;
      if (!wrap || !sheen || prefersReducedMotion()) return;

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay,
        scrollTrigger: {
          trigger: wrap,
          start: "top 85%",
          toggleActions: "play pause resume pause",
        },
      });

      tl.fromTo(
        sheen,
        { xPercent: -120, opacity: 0 },
        {
          xPercent: 140,
          opacity: 1,
          duration: 1.45,
          ease: EASE.power4InOut,
        }
      ).to(sheen, { opacity: 0, duration: 0.25 }, "-=0.2");
    },
    { scope: wrapRef, dependencies: [repeatDelay] }
  );

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      {children}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 gold-sheen-band opacity-0"
      />
    </div>
  );
}
