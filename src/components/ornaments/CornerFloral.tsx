import React from "react";

interface CornerFloralProps {
  position?: "tl" | "tr" | "bl" | "br";
  className?: string;
}

const ROTATION: Record<NonNullable<CornerFloralProps["position"]>, string> = {
  tl: "",
  tr: "scale(-1, 1)",
  bl: "scale(1, -1)",
  br: "scale(-1, -1)",
};

/**
 * Sleek minimal rose-stem & delicate gold corner ornament.
 */
export function CornerFloral({
  position = "tl",
  className = "",
}: CornerFloralProps) {
  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: ROTATION[position] }}
      aria-hidden="true"
    >
      {/* Sleek corner stems */}
      <path
        data-draw="true"
        d="M10 94 C10 52, 22 22, 60 12 C74 8.5, 86 9, 96 11"
        stroke="var(--gold)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        data-draw="true"
        d="M18 76 C18 46, 30 26, 56 18"
        stroke="var(--gold-dark)"
        strokeWidth="0.65"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      {/* Sleek botanical rose leaves */}
      <path
        data-draw="true"
        d="M18 52 C11 49, 10 40, 19 41 C22 45, 22 50, 18 52 Z"
        stroke="var(--gold)"
        strokeWidth="0.85"
      />
      <path
        data-draw="true"
        d="M44 17 C45 9, 54 9, 54 17 C50 20, 46 20, 44 17 Z"
        stroke="var(--gold)"
        strokeWidth="0.85"
      />
      {/* Minimal pink & white rose buds */}
      <circle
        cx="25"
        cy="25"
        r="4"
        fill="var(--petal-1)"
        fillOpacity="0.7"
        stroke="var(--gold)"
        strokeWidth="0.65"
      />
      <circle
        cx="36"
        cy="19"
        r="2.8"
        fill="var(--petal-2)"
        stroke="var(--gold)"
        strokeWidth="0.6"
      />
      <circle
        cx="19"
        cy="36"
        r="2.6"
        fill="var(--petal-2)"
        stroke="var(--gold)"
        strokeWidth="0.6"
      />
    </svg>
  );
}
