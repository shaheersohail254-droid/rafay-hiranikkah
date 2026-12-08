import React from "react";

interface JaaliProps {
  className?: string;
  idPrefix?: string;
}

/**
 * Faint 8-point Islamic geometric star lattice overlay (subtle background texture).
 */
export function JaaliPattern({ className = "", idPrefix = "mughal-jaali" }: JaaliProps) {
  const patternId = `${idPrefix}-tile`;
  return (
    <svg
      className={className}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M32 4 L39 25 L60 32 L39 39 L32 60 L25 39 L4 32 L25 25 Z"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.55"
            strokeOpacity="0.22"
          />
          <rect
            x="16"
            y="16"
            width="32"
            height="32"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.45"
            strokeOpacity="0.16"
          />
          <rect
            x="16"
            y="16"
            width="32"
            height="32"
            transform="rotate(45 32 32)"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.45"
            strokeOpacity="0.16"
          />
          <circle
            cx="32"
            cy="32"
            r="3"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.5"
            strokeOpacity="0.24"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
