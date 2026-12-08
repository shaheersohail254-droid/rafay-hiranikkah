import React from "react";

interface LanternProps {
  className?: string;
}

export function Lantern({ className = "" }: LanternProps) {
  return (
    <svg
      viewBox="0 0 64 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="lantern-glow" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0.95" />
          <stop offset="45%" stopColor="var(--gold-light)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient halo */}
      <circle cx="32" cy="96" r="28" fill="url(#lantern-glow)" />

      {/* Hanging chain */}
      <line
        x1="32"
        y1="0"
        x2="32"
        y2="46"
        stroke="var(--gold-dark)"
        strokeWidth="1.1"
        strokeDasharray="3 2"
      />
      <circle
        cx="32"
        cy="49"
        r="3.2"
        stroke="var(--gold)"
        strokeWidth="1.1"
      />

      {/* Dome cap */}
      <path
        d="M20 68 C22 57, 27 53, 32 52 C37 53, 42 57, 44 68 Z"
        stroke="var(--gold-dark)"
        strokeWidth="1.2"
        fill="var(--gold)"
        fillOpacity="0.22"
      />

      {/* Lantern glass body */}
      <path
        d="M17 68 H47 L43 112 H21 L17 68 Z"
        stroke="var(--gold-dark)"
        strokeWidth="1.2"
        fill="#FFF6DA"
        fillOpacity="0.42"
      />
      {/* Lattice bars */}
      <path
        d="M25 68 L26 112 M39 68 L38 112 M19 88 H45"
        stroke="var(--gold-dark)"
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
      {/* Inner candle flame */}
      <path
        d="M32 82 C35 87, 35 95, 32 97 C29 95, 29 87, 32 82 Z"
        fill="#FFE39F"
      />

      {/* Base finial */}
      <path
        d="M21 112 H43 L35 123 H29 L21 112 Z M32 123 V133"
        stroke="var(--gold-dark)"
        strokeWidth="1.1"
        fill="var(--gold)"
        fillOpacity="0.25"
      />
      <circle cx="32" cy="135" r="2" fill="var(--gold)" />
    </svg>
  );
}
