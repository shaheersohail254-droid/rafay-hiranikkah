import React from "react";

export function Crescent({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        data-draw="true"
        d="M29 8 A15 15 0 1 0 38 35 A12 12 0 1 1 29 8 Z"
        stroke="var(--gold-light)"
        strokeWidth="1.2"
        fill="var(--gold-light)"
        fillOpacity="0.22"
      />
      <path
        data-draw="true"
        d="M34 15 L35.5 18.5 L39 20 L35.5 21.5 L34 25 L32.5 21.5 L29 20 L32.5 18.5 Z"
        stroke="var(--gold-light)"
        strokeWidth="0.9"
        fill="var(--gold-light)"
        fillOpacity="0.55"
      />
    </svg>
  );
}
