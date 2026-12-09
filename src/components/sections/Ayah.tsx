"use client";

import React from "react";
import Image from "next/image";
import type { InviteConfig } from "@/config/invite";
import { DrawSVG } from "@/components/motion/DrawSVG";
import { RevealText } from "@/components/motion/RevealText";
import { MughalArch } from "@/components/ornaments/Arch";
import { Divider } from "@/components/ornaments/Divider";

export function Ayah({ config }: { config: InviteConfig }) {
  return (
    <section className="relative py-16 sm:py-20 px-4 sm:px-8 overflow-hidden">
      <div className="relative max-w-[440px] sm:max-w-[520px] lg:max-w-[600px] mx-auto px-12 sm:px-20 lg:px-24 pt-24 sm:pt-28 pb-12 sm:pb-16 flex flex-col items-center text-center">
        {/* Drawable Mughal Arch Frame */}
        <DrawSVG
          duration={1.55}
          stagger={0.1}
          className="pointer-events-none absolute inset-0"
        >
          <MughalArch className="w-full h-full" idPrefix="ayah-arch" />
        </DrawSVG>

        <div className="relative z-10 w-full flex flex-col items-center">
          <RevealText
            as="p"
            split="lines"
            className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.28em] sm:tracking-[0.32em] text-[var(--gold-dark)] font-semibold mb-4"
          >
            {config.copy.ayahEyebrow}
          </RevealText>

          {/* Arabic Ayah — word by word reveal, strict RTL */}
          <RevealText
            as="p"
            split="words"
            stagger={0.055}
            duration={1.0}
            lang="ar"
            dir="rtl"
            className="arabic-script text-[15px] min-[375px]:text-[16px] sm:text-[18.5px] lg:text-[20px] text-[var(--ink)] max-w-[235px] min-[375px]:max-w-[255px] sm:max-w-[330px] lg:max-w-[380px] mb-5"
          >
            {config.islamic.ayah.arabic}
          </RevealText>

          <DrawSVG duration={1.1} className="mb-5">
            <Divider variant="crescent" idPrefix="ayah-div" />
          </DrawSVG>

          {/* English Translation — line by line reveal */}
          <RevealText
            as="p"
            split="lines"
            stagger={0.1}
            blur
            className="text-[16px] sm:text-[17px] italic font-medium leading-relaxed text-[var(--muted)] max-w-[300px] sm:max-w-[360px] lg:max-w-[400px]"
          >
            &ldquo;{config.islamic.ayah.translation}&rdquo;
          </RevealText>

          {config.features.urdu && config.islamic.ayah.urdu && (
            <RevealText
              as="p"
              split="words"
              lang="ur"
              dir="rtl"
              className="urdu-script text-[15px] text-[var(--muted)] mt-4 max-w-[300px]"
            >
              {config.islamic.ayah.urdu}
            </RevealText>
          )}

          <RevealText
            as="p"
            split="lines"
            delay={0.15}
            className="mt-5 text-[11px] uppercase tracking-[0.26em] text-[var(--gold-dark)] font-semibold"
          >
            {config.islamic.ayah.reference}
          </RevealText>
        </div>
      </div>

      {/* Sleek Pink & White Roses Botanical Garland Divider */}
      <div className="relative max-w-[280px] sm:max-w-[340px] lg:max-w-[400px] mx-auto mt-2 opacity-95 pointer-events-none">
        <Image
          src={config.images.brideVignette}
          alt="Hand-painted blush-pink and ivory-white roses floral divider"
          width={609}
          height={370}
          sizes="(max-width: 640px) 75vw, 400px"
          className="w-full h-auto"
        />
      </div>
    </section>
  );
}
