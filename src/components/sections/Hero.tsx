"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { InviteConfig } from "@/config/invite";
import { IMAGE_BLURS } from "@/lib/image-blur";
import { useInviteContext } from "@/components/providers/InviteProviders";
import {
  ensureGsapRegistered,
  gsap,
  SplitText,
  useGSAP,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { Divider } from "@/components/ornaments/Divider";
import { Crescent } from "@/components/ornaments/Crescent";
import { GoldDust } from "@/components/effects/GoldDust";
import { LightRays } from "@/components/effects/LightRays";

interface HeroProps {
  config: InviteConfig;
}

export function Hero({ config }: HeroProps) {
  const { isOpened } = useInviteContext();
  const sectionRef = useRef<HTMLElement>(null);
  const bismillahRef = useRef<HTMLParagraphElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const groomRef = useRef<HTMLHeadingElement>(null);
  const ampRef = useRef<HTMLSpanElement>(null);
  const brideRef = useRef<HTMLHeadingElement>(null);
  const dividerWrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const coupleImgRef = useRef<HTMLDivElement>(null);
  const fgFloralRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Mouse parallax on desktop + DeviceOrientation parallax on mobile
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const handleMouse = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setTilt({ x: nx * 8, y: ny * 8 });
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 30));
      const ny = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
      setTilt({ x: nx * 10, y: ny * 8 });
    };

    window.addEventListener("mousemove", handleMouse, { passive: true });
    if (
      typeof window !== "undefined" &&
      "DeviceOrientationEvent" in window &&
      typeof (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> })
        .requestPermission !== "function"
    ) {
      window.addEventListener("deviceorientation", handleOrientation, {
        passive: true,
      });
    }

    return () => {
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, []);

  // Cinematic Hero Reveal once intro gate opens
  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!isOpened) return;

      const reduced = prefersReducedMotion();
      let splitGroom: SplitText | null = null;
      let splitBride: SplitText | null = null;
      let cancelled = false;

      const run = () => {
        if (cancelled) return;
        const tl = gsap.timeline({ delay: 0.08 });

        if (reduced) {
          tl.fromTo(
            [
              bismillahRef.current,
              eyebrowRef.current,
              hostRef.current,
              groomRef.current,
              ampRef.current,
              brideRef.current,
              frameRef.current,
              scrollCueRef.current,
            ].filter(Boolean),
            { opacity: 0 },
            { opacity: 1, duration: 0.55, stagger: 0.08 }
          );
          return;
        }

        // 1. Bismillah RTL ink-writing sweep
        tl.fromTo(
          bismillahRef.current,
          { clipPath: "inset(0% 0% 0% 100%)", opacity: 0.25 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.95,
            ease: EASE.expoOut,
          }
        )
          // 2. Eyebrow & host lines
          .fromTo(
            eyebrowRef.current,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, ease: EASE.expoOut },
            0.15
          )
          .fromTo(
            hostRef.current,
            { y: 18, opacity: 0, filter: "blur(5px)" },
            {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.8,
              ease: EASE.expoOut,
            },
            0.25
          );

        // 3. SplitText handwritten-style character stagger for Couple Names
        if (groomRef.current) {
          splitGroom = SplitText.create(groomRef.current, { type: "chars,words" });
          gsap.set(splitGroom.chars, {
            opacity: 0,
            y: 14,
            rotateZ: -3,
            filter: "blur(4px)",
          });
          tl.to(
            splitGroom.chars,
            {
              opacity: 1,
              y: 0,
              rotateZ: 0,
              filter: "blur(0px)",
              duration: 0.72,
              stagger: 0.022,
              ease: EASE.expoOut,
              clearProps: "filter",
            },
            0.38
          );
        }

        if (ampRef.current) {
          tl.fromTo(
            ampRef.current,
            { scale: 0.7, opacity: 0, filter: "blur(6px)" },
            {
              scale: 1,
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.65,
              ease: EASE.expoOut,
            },
            0.62
          );
        }

        if (brideRef.current && config.couple.bride.show) {
          splitBride = SplitText.create(brideRef.current, { type: "chars,words" });
          gsap.set(splitBride.chars, {
            opacity: 0,
            y: 14,
            rotateZ: -3,
            filter: "blur(4px)",
          });
          tl.to(
            splitBride.chars,
            {
              opacity: 1,
              y: 0,
              rotateZ: 0,
              filter: "blur(0px)",
              duration: 0.72,
              stagger: 0.024,
              ease: EASE.expoOut,
              clearProps: "filter",
            },
            0.72
          );
        }

        // 4. Divider draws outward from center
        if (dividerWrapRef.current) {
          const paths = dividerWrapRef.current.querySelectorAll('[data-draw="true"]');
          if (paths.length) {
            gsap.set(paths, { drawSVG: "0%" });
            tl.to(
              paths,
              {
                drawSVG: "100%",
                duration: 0.9,
                stagger: 0.05,
                ease: EASE.power4InOut,
              },
              0.85
            );
          }
        }

        // 5. Arch illustration frame rises + Ken Burns gentle drift
        tl.fromTo(
          frameRef.current,
          { y: 28, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 1.05, ease: EASE.expoOut },
          0.65
        ).fromTo(
          scrollCueRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, ease: EASE.expoOut },
          1.15
        );

        // Slow Ken Burns continuous drift on couple artwork
        if (coupleImgRef.current) {
          gsap.fromTo(
            coupleImgRef.current,
            { scale: 1.0 },
            {
              scale: 1.075,
              duration: 16,
              repeat: -1,
              yoyo: true,
              ease: EASE.sineInOut,
            }
          );
        }
      };

      if (typeof document !== "undefined" && document.fonts?.ready) {
        void document.fonts.ready.then(run);
      } else {
        run();
      }

      return () => {
        cancelled = true;
        splitGroom?.revert();
        splitBride?.revert();
      };
    },
    { scope: sectionRef, dependencies: [isOpened] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] pt-10 sm:pt-12 pb-8 sm:pb-10 px-5 sm:px-8 lg:px-14 flex flex-col items-center justify-between overflow-hidden"
    >
      {/* Soft top warm light rays & gold dust */}
      <LightRays intensity="soft" />
      <GoldDust density="medium" />

      {/* Top Foreground Sleek Pink & White Rose Corner Accents with Tilt Parallax */}
      <div
        ref={fgFloralRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-between transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.45}px, 0)`,
        }}
      >
        <Image
          src={config.images.floralCorner}
          alt=""
          width={160}
          height={160}
          className="w-24 min-[375px]:w-28 sm:w-36 md:w-44 lg:w-52 h-auto opacity-90 -translate-x-1 -translate-y-1"
        />
        <Image
          src={config.images.floralCorner}
          alt=""
          width={160}
          height={160}
          className="w-24 min-[375px]:w-28 sm:w-36 md:w-44 lg:w-52 h-auto opacity-90 scale-x-[-1] translate-x-1 -translate-y-1"
        />
      </div>

      {/* Main Responsive Hero Grid: Stacked on Mobile, Full-Viewport Editorial 2-Column on Desktop */}
      <div className="relative z-10 w-full max-w-6xl mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10 pt-2">
        {/* Main Typography Block */}
        <div className="lg:col-span-6 w-full flex flex-col items-center text-center">
          {/* Bismillah */}
          <p
            ref={bismillahRef}
            lang="ar"
            dir="rtl"
            className="arabic-script text-[24px] sm:text-[30px] lg:text-[34px] gold-foil-text mb-3 sm:mb-4"
          >
            {config.islamic.bismillah}
          </p>

          {/* Eyebrow */}
          <p
            ref={eyebrowRef}
            className="text-[11px] sm:text-[12px] uppercase tracking-[0.32em] text-[var(--gold-dark)] font-semibold mb-3 sm:mb-4 opacity-0"
          >
            {config.copy.heroEyebrow}
          </p>

          {/* Families Host Line */}
          <div
            ref={hostRef}
            className="max-w-[420px] text-[15px] sm:text-[16px] leading-relaxed text-[var(--muted)] mb-4 sm:mb-5 opacity-0"
          >
            <p className="font-semibold text-[var(--ink)] tracking-wide">
              {config.families.groomParents}{" "}
              <span className="gold-foil-static italic mx-1">&amp;</span>{" "}
              {config.families.brideParents}
            </p>
            <p className="italic font-medium mt-1">{config.families.hostLine}</p>
          </div>

          {/* Couple Names — Script Hero Moment */}
          <div className="w-full px-1 flex flex-col items-center">
            <h1
              ref={groomRef}
              className="font-script text-[clamp(2.35rem,9.5vw,3.15rem)] lg:text-[clamp(2.85rem,4.2vw,3.85rem)] leading-[1.2] text-[var(--ink)] px-2"
            >
              {config.couple.groom.fullName}
            </h1>

            {config.couple.bride.show && (
              <>
                <span
                  ref={ampRef}
                  className="font-script text-[2rem] lg:text-[2.4rem] gold-foil-text my-0.5 drop-shadow-[0_0_12px_rgba(230,205,146,0.55)] opacity-0"
                  aria-hidden="true"
                >
                  &amp;
                </span>
                <h2
                  ref={brideRef}
                  className="font-script text-[clamp(2.35rem,9.5vw,3.15rem)] lg:text-[clamp(2.85rem,4.2vw,3.85rem)] leading-[1.2] text-[var(--ink)] px-2"
                >
                  {config.couple.bride.fullName}
                </h2>
              </>
            )}
          </div>

          {/* Urdu welcome line if enabled */}
          {config.features.urdu && (
            <p
              lang="ur"
              dir="rtl"
              className="urdu-script text-base text-[var(--muted)] mt-2"
            >
              {config.copy.urduWelcome}
            </p>
          )}

          {/* Center-outward Gold Divider */}
          <div ref={dividerWrapRef} className="mt-4 mb-2 lg:mb-4">
            <Divider variant="diamond" idPrefix="hero-div" />
          </div>
        </div>

        {/* Arch-Framed Custom Watercolour Couple Illustration */}
        <div
          ref={frameRef}
          className="lg:col-span-6 relative z-10 w-full max-w-[min(84vw,360px)] sm:max-w-[390px] lg:max-w-[min(32vw,45dvh,380px)] mx-auto opacity-0"
          style={{
            transform: `translate3d(${tilt.x * -0.55}px, ${tilt.y * -0.45}px, 0)`,
            transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <div
            className="relative p-[7px] rounded-t-[180px] rounded-b-2xl shadow-[0_20px_56px_-18px_rgba(61,52,38,0.32)]"
            style={{
              background:
                "linear-gradient(155deg, var(--gold-light) 0%, var(--gold) 45%, var(--gold-dark) 100%)",
            }}
          >
            <div className="relative aspect-[3/4] w-full rounded-t-[174px] rounded-b-xl overflow-hidden bg-[var(--bg-2)]">
              <div ref={coupleImgRef} className="relative w-full h-full will-change-transform">
                <Image
                  src={config.images.heroCouple}
                  alt={`Hand-painted watercolour illustration of ${config.couple.groom.fullName} and ${config.couple.bride.fullName} walking toward a Mughal arch`}
                  fill
                  priority
                  sizes="(max-width: 640px) 84vw, (max-width: 1024px) 390px, 400px"
                  placeholder="blur"
                  blurDataURL={IMAGE_BLURS.heroCouple}
                  className="object-cover"
                />
              </div>

              {/* Subtle warm inner edge vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  boxShadow: "inset 0 0 42px rgba(61,52,38,0.16)",
                }}
              />

              {/* Soft shimmering embroidery light glaze */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25 mix-blend-soft-light"
                style={{
                  background:
                    "radial-gradient(circle at 58% 64%, var(--gold-light), transparent 55%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Cue */}
      <div
        ref={scrollCueRef}
        className="relative z-10 mt-6 lg:mt-4 flex flex-col items-center gap-1.5 opacity-0"
      >
        <Crescent className="w-5 h-5 animate-bounce" />
        <span className="w-px h-5 sm:h-6 bg-gradient-to-b from-[var(--gold)] to-transparent" />
      </div>
    </section>
  );
}
