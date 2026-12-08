import React from "react";

interface ArchProps {
  className?: string;
  idPrefix?: string;
}

/**
 * Multi-foil Mughal ogee arch SVG with finial crest.
 * Paths carry `data-draw="true"` for GSAP DrawSVG animation.
 */
export function MughalArch({ className = "", idPrefix = "arch" }: ArchProps) {
  const gradId = `${idPrefix}-arch-grad`;
  return (
    <svg
      viewBox="0 0 360 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--gold-dark)" />
          <stop offset="45%" stopColor="var(--gold-light)" />
          <stop offset="100%" stopColor="var(--gold-dark)" />
        </linearGradient>
      </defs>

      {/* Primary Multi-Foil Mughal Arch */}
      <path
        data-draw="true"
        d="M32 500 V185 C32 165 44 152 54 142 C49 124 62 108 80 105 C83 84 102 72 121 75 C132 55 154 44 180 28 C206 44 228 55 239 75 C258 72 277 84 280 105 C298 108 311 124 306 142 C316 152 328 165 328 185 V500"
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Inner Echo Arch */}
      <path
        data-draw="true"
        d="M42 496 V190 C42 173 53 161 62 152 C59 136 70 121 86 119 C90 100 107 89 125 91 C135 73 156 61 180 46 C204 61 225 73 235 91 C253 89 270 100 274 119 C290 121 301 136 298 152 C307 161 318 173 318 190 V496"
        stroke={`url(#${gradId})`}
        strokeWidth="0.75"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />

      {/* Top Finial / Kalash */}
      <path
        data-draw="true"
        d="M180 10 V28 M174 19 C174 15 186 15 186 19 C186 24 174 24 174 19 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
