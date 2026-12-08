"use client";

import React, { useRef } from "react";
import {
  ensureGsapRegistered,
  gsap,
  useGSAP,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations/gsap";

interface DrawSVGProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
  triggerOnMount?: boolean;
}

export function DrawSVG({
  children,
  className = "",
  duration = 1.35,
  stagger = 0.08,
  delay = 0,
  start = "top 92%",
  triggerOnMount = false,
}: DrawSVGProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = containerRef.current;
      if (!el) return;

      const paths = el.querySelectorAll<SVGGeometryElement>(
        '[data-draw="true"], path[data-draw], circle[data-draw], line[data-draw]'
      );
      if (paths.length === 0) return;

      if (prefersReducedMotion()) {
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.45,
            delay,
            scrollTrigger: triggerOnMount
              ? undefined
              : { trigger: el, start, once: true },
          }
        );
        return;
      }

      gsap.set(paths, { drawSVG: "0%" });
      gsap.to(paths, {
        drawSVG: "100%",
        duration,
        delay,
        stagger,
        ease: EASE.power4InOut,
        scrollTrigger: triggerOnMount
          ? undefined
          : {
              trigger: el,
              start,
              once: true,
            },
      });
    },
    { scope: containerRef, dependencies: [duration, stagger, delay, start, triggerOnMount] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
