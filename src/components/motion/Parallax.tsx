"use client";

import React, { useRef } from "react";
import {
  ensureGsapRegistered,
  gsap,
  useGSAP,
  prefersReducedMotion,
} from "@/lib/animations/gsap";

interface ParallaxProps {
  children: React.ReactNode;
  speed?: number; // negative = slower/upward, positive = downward
  className?: string;
}

export function Parallax({
  children,
  speed = -28,
  className = "",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      gsap.fromTo(
        el,
        { y: -speed * 0.5 },
        {
          y: speed * 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: ref, dependencies: [speed] }
  );

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
