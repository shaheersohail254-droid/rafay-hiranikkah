import React from "react";

interface DividerProps {
  variant?: "diamond" | "crescent";
  className?: string;
  idPrefix?: string;
}

export function Divider({
  variant = "diamond",
  className = "",
  idPrefix = "div",
}: DividerProps) {
  const gradId = `${idPrefix}-div-grad`;
  return (
    <svg
      viewBox="0 0 280 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-56 h-7 mx-auto ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          x1="16"
          y1="14"
          x2="264"
          y2="14"
        >
          <stop offset="0%" stopColor="var(--gold)" stopOpacity="0" />
          <stop offset="25%" stopColor="var(--gold)" stopOpacity="0.85" />
          <stop offset="50%" stopColor="var(--gold-light)" stopOpacity="1" />
          <stop offset="75%" stopColor="var(--gold)" stopOpacity="0.85" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Left & Right symmetric stems drawing outward */}
      <path
        data-draw="true"
        d="M124 14 H16"
        stroke={`url(#${gradId})`}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        data-draw="true"
        d="M156 14 H264"
        stroke={`url(#${gradId})`}
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Flanking subtle paisley curls */}
      <path
        data-draw="true"
        d="M120 14 C112 8, 102 8, 96 14 C102 20, 112 20, 120 14 Z"
        stroke="var(--gold)"
        strokeWidth="0.85"
        strokeOpacity="0.7"
      />
      <path
        data-draw="true"
        d="M160 14 C168 8, 178 8, 184 14 C178 20, 168 20, 160 14 Z"
        stroke="var(--gold)"
        strokeWidth="0.85"
        strokeOpacity="0.7"
      />

      {variant === "crescent" ? (
        <path
          data-draw="true"
          d="M143 7.5 A6.5 6.5 0 1 0 143 20.5 A5 5 0 1 1 143 7.5 Z"
          stroke="var(--gold-dark)"
          strokeWidth="1.1"
          fill="var(--gold-light)"
          fillOpacity="0.35"
        />
      ) : (
        <path
          data-draw="true"
          d="M140 6 L147 14 L140 22 L133 14 Z"
          stroke="var(--gold-dark)"
          strokeWidth="1.1"
          fill="var(--gold-light)"
          fillOpacity="0.35"
        />
      )}
    </svg>
  );
}
