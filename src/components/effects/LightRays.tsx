import React from "react";

interface LightRaysProps {
  className?: string;
  intensity?: "soft" | "warm";
}

export function LightRays({
  className = "",
  intensity = "soft",
}: LightRaysProps) {
  const opacity = intensity === "warm" ? 0.34 : 0.2;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[140%] h-[420px] rounded-full blur-3xl"
        style={{
          opacity,
          background:
            "radial-gradient(ellipse at 50% 15%, var(--gold-light) 0%, rgba(230,205,146,0.28) 40%, transparent 74%)",
        }}
      />
      <div
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-[260px] h-[360px] -rotate-12 blur-2xl"
        style={{
          opacity: opacity * 0.75,
          background:
            "linear-gradient(180deg, var(--gold-light) 0%, transparent 82%)",
        }}
      />
      <div
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-[220px] h-[360px] rotate-12 blur-2xl"
        style={{
          opacity: opacity * 0.65,
          background:
            "linear-gradient(180deg, var(--gold-light) 0%, transparent 82%)",
        }}
      />
    </div>
  );
}
