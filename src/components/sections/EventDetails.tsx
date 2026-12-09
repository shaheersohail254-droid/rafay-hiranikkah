"use client";

import React, { useRef } from "react";
import { motion } from "motion/react";
import type { InviteConfig, InviteEvent } from "@/config/invite";
import {
  ensureGsapRegistered,
  gsap,
  useGSAP,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { RevealText } from "@/components/motion/RevealText";
import { DrawSVG } from "@/components/motion/DrawSVG";
import { GoldShimmer } from "@/components/motion/GoldShimmer";
import { CornerFloral } from "@/components/ornaments/CornerFloral";

function parseCalendarDisplay(event: InviteEvent) {
  const d = new Date(event.date);
  const weekday = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Asia/Karachi",
  }).format(d);
  const day = Number(
    new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      timeZone: "Asia/Karachi",
    }).format(d)
  );
  // Display month only (year 2027 omitted per client preference)
  const monthOnly = new Intl.DateTimeFormat("en-US", {
    month: "long",
    timeZone: "Asia/Karachi",
  }).format(d);
  return { weekday, day, monthOnly };
}

function EventCard({
  event,
  index,
}: {
  event: InviteEvent;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const dayNumRef = useRef<HTMLSpanElement>(null);
  const cal = parseCalendarDisplay(event);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const card = cardRef.current;
      const dayEl = dayNumRef.current;
      if (!card) return;

      if (prefersReducedMotion()) {
        gsap.fromTo(
          card,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.45,
            scrollTrigger: { trigger: card, start: "top 90%", once: true },
          }
        );
        return;
      }

      gsap.fromTo(
        card,
        {
          y: 44,
          opacity: 0,
          rotateX: 12,
          scale: 0.96,
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          scale: 1,
          duration: 1.15,
          delay: index * 0.1,
          ease: EASE.expoOut,
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            once: true,
          },
        }
      );

      if (dayEl) {
        const counter = { val: 1 };
        gsap.to(counter, {
          val: cal.day,
          duration: 1.25,
          ease: EASE.expoOut,
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            dayEl.textContent = String(Math.round(counter.val)).padStart(2, "0");
          },
        });
      }
    },
    { scope: cardRef, dependencies: [cal.day, index] }
  );

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -3, rotateX: 1.5 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: "900px", transformStyle: "preserve-3d" }}
      className="relative"
    >
      <GoldShimmer className="rounded-t-[170px] rounded-b-2xl">
        <div
          className="relative rounded-t-[170px] rounded-b-2xl border border-[var(--gold)]/55 px-6 sm:px-8 pt-12 pb-9 text-center shadow-[0_18px_48px_-16px_rgba(61,52,38,0.18)] overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 50% 18%, color-mix(in srgb, var(--gold-light) 18%, transparent), transparent 62%), var(--surface)",
          }}
        >
          {/* Inner hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-t-[162px] rounded-b-xl border border-[var(--gold)]/30"
          />

          {/* Sleek corner rose stems */}
          <DrawSVG
            duration={1.2}
            className="pointer-events-none absolute bottom-1.5 left-1.5 w-14 h-14 opacity-70"
          >
            <CornerFloral position="bl" className="w-full h-full" />
          </DrawSVG>
          <DrawSVG
            duration={1.2}
            className="pointer-events-none absolute bottom-1.5 right-1.5 w-14 h-14 opacity-70"
          >
            <CornerFloral position="br" className="w-full h-full" />
          </DrawSVG>

          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold-dark)] font-semibold mb-2">
            Insha&rsquo;Allah
          </p>

          <h3 className="font-script text-[clamp(2rem,8vw,2.5rem)] gold-foil-text mb-6">
            {event.name}
          </h3>

          {/* Elegant Calendar Block (Day + Number + Month, without year) */}
          <div className="my-5 py-4 border-y border-[var(--gold)]/25 flex flex-col items-center">
            <span className="text-[11px] uppercase tracking-[0.32em] text-[var(--muted)] font-semibold">
              {cal.weekday}
            </span>
            <span
              ref={dayNumRef}
              className="font-serif text-[clamp(3rem,12vw,3.75rem)] leading-none font-semibold gold-foil-static my-1.5 tabular-nums"
            >
              {String(cal.day).padStart(2, "0")}
            </span>
            <span className="text-[13px] uppercase tracking-[0.28em] text-[var(--ink)] font-semibold">
              {cal.monthOnly}
            </span>
          </div>

          {/* Time & Venue Info */}
          <div className="space-y-4 text-[15px] mt-5">
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[var(--gold-dark)] font-semibold">
                Time
              </span>
              <span className="text-[var(--ink)] font-semibold">
                {event.displayTime}
              </span>
            </div>

            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[var(--gold-dark)] font-semibold">
                Venue
              </span>
              <span className="text-[var(--ink)] font-semibold text-[17px]">
                {event.venue.name}
              </span>
              {event.venue.address && (
                <span className="text-[13px] text-[var(--muted)] italic">
                  {event.venue.address}
                </span>
              )}
            </div>
          </div>
        </div>
      </GoldShimmer>
    </motion.div>
  );
}

export function EventDetails({ config }: { config: InviteConfig }) {
  return (
    <section className="relative py-16 px-4 sm:px-8">
      <div className="max-w-[440px] sm:max-w-[560px] lg:max-w-[660px] mx-auto">
        <div className="text-center mb-9">
          <RevealText
            as="p"
            split="lines"
            className="text-[10px] uppercase tracking-[0.32em] text-[var(--gold-dark)] font-semibold mb-2"
          >
            {config.copy.eventsEyebrow}
          </RevealText>
          <RevealText
            as="h2"
            split="words"
            className="font-serif text-[clamp(1.75rem,6vw,2.15rem)] font-semibold text-[var(--ink)]"
          >
            {config.copy.eventsHeading}
          </RevealText>
        </div>

        <div className="space-y-8">
          {config.events.map((event, idx) => (
            <EventCard key={event.id} event={event} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
