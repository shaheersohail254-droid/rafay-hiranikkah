"use client";

import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";

interface GoldDustProps {
  density?: "low" | "medium";
  className?: string;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  baseAlpha: number;
}

export function GoldDust({ density = "medium", className = "" }: GoldDustProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 640;
    const count =
      density === "low" ? (isMobile ? 12 : 20) : isMobile ? 20 : 34;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let goldColor = "#E6CD92";

    const readGold = () => {
      const v = getComputedStyle(document.documentElement)
        .getPropertyValue("--gold-light")
        .trim();
      if (v) goldColor = v;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readGold();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("nikkah-theme-change", readGold);

    const motes: Mote[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.15 - Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: 0.22 + Math.random() * 0.55,
    }));

    let isVisible = true;
    let isTabActive = !document.hidden;
    let rafId = 0;

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    const onVis = () => {
      isTabActive = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    let tick = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!isVisible || !isTabActive) return;

      tick += 0.03;
      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        m.x += m.vx + Math.sin(tick * 0.7 + m.phase) * 0.14;
        m.y += m.vy;

        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const pulse = 0.55 + 0.45 * Math.sin(tick + m.phase);
        ctx.globalAlpha = m.baseAlpha * pulse;
        ctx.fillStyle = goldColor;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("nikkah-theme-change", readGold);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}
