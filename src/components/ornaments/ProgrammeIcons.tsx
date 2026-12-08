import React from "react";
import type { ProgrammeIcon } from "@/config/invite";

interface Props {
  icon: ProgrammeIcon;
  className?: string;
}

export function ProgrammeLineIcon({ icon, className = "w-5 h-5" }: Props) {
  switch (icon) {
    case "door":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            data-draw="true"
            d="M7 24 V11 C7 6.5 10.5 3.5 14 3.5 C17.5 3.5 21 6.5 21 11 V24 M4 24 H24 M14 3.5 V24"
            stroke="var(--gold-dark)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="11.5" cy="14.5" r="0.9" fill="var(--gold-dark)" />
          <circle cx="16.5" cy="14.5" r="0.9" fill="var(--gold-dark)" />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle
            data-draw="true"
            cx="11.5"
            cy="15.5"
            r="6"
            stroke="var(--gold-dark)"
            strokeWidth="1.25"
          />
          <circle
            data-draw="true"
            cx="17"
            cy="15.5"
            r="6"
            stroke="var(--gold)"
            strokeWidth="1.25"
          />
          <path
            data-draw="true"
            d="M14 5.5 L16 8 L14 10 L12 8 Z"
            stroke="var(--gold-dark)"
            strokeWidth="1"
            fill="var(--gold-light)"
            fillOpacity="0.45"
          />
        </svg>
      );
    case "dinner":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            data-draw="true"
            d="M6 19 C6 13.5 9.5 10 14 10 C18.5 10 22 13.5 22 19 M4 19.5 H24 M14 7 V10 M11.5 7 H16.5 M8 22.5 H20"
            stroke="var(--gold-dark)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );
    case "moon":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            data-draw="true"
            d="M17.5 6 A8.5 8.5 0 1 0 22.5 20.5 A6.8 6.8 0 1 1 17.5 6 Z"
            stroke="var(--gold-dark)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            data-draw="true"
            d="M20 9.5 L20.8 11.2 L22.5 12 L20.8 12.8 L20 14.5 L19.2 12.8 L17.5 12 L19.2 11.2 Z"
            stroke="var(--gold-dark)"
            strokeWidth="0.9"
          />
        </svg>
      );
  }
}
