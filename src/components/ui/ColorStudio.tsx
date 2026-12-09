"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import {
  THEME_PRESETS,
  getThemeCssVars,
  type ThemePresetId,
} from "@/config/themes";

interface ColorField {
  cssVar: string;
  tokenKey: string;
  label: string;
}

interface ColorGroup {
  title: string;
  fields: ColorField[];
}

const COLOR_GROUPS: ColorGroup[] = [
  {
    title: "Backgrounds & Surfaces",
    fields: [
      { cssVar: "--bg", tokenKey: "bg", label: "Main Background" },
      { cssVar: "--bg-2", tokenKey: "bg2", label: "Secondary Warm Tone" },
      { cssVar: "--surface", tokenKey: "surface", label: "Card Surface" },
      { cssVar: "--backdrop", tokenKey: "backdrop", label: "Outer Backdrop" },
    ],
  },
  {
    title: "Gold Foil & Borders",
    fields: [
      { cssVar: "--gold", tokenKey: "gold", label: "Metallic Gold" },
      { cssVar: "--gold-light", tokenKey: "goldLight", label: "Light Gold Sheen" },
      { cssVar: "--gold-dark", tokenKey: "goldDark", label: "Dark / Primary Gold" },
      { cssVar: "--primary", tokenKey: "primary", label: "Primary Button" },
    ],
  },
  {
    title: "Typography",
    fields: [
      { cssVar: "--ink", tokenKey: "ink", label: "Headings & Main Text" },
      { cssVar: "--muted", tokenKey: "muted", label: "Subtitles & Muted" },
    ],
  },
  {
    title: "Countdown Night Card",
    fields: [
      { cssVar: "--night-bg", tokenKey: "nightBg", label: "Night Sky Base" },
      { cssVar: "--night-bg-2", tokenKey: "nightBg2", label: "Night Sky Glow" },
      { cssVar: "--night-ink", tokenKey: "nightInk", label: "Countdown Text" },
    ],
  },
  {
    title: "Rose & Falling Petals",
    fields: [
      { cssVar: "--accent", tokenKey: "accent", label: "Rose Accent" },
      { cssVar: "--petal-1", tokenKey: "petal1", label: "Petal Color 1" },
      { cssVar: "--petal-2", tokenKey: "petal2", label: "Petal Color 2" },
    ],
  },
];

const STORAGE_KEY = "nikkah_custom_colors_v1";
const HEX6_RE = /^#[0-9A-Fa-f]{6}$/;

const subscribeEmpty = () => () => {};
const getServerDisabled = () => false;
const getClientEnabled = () => {
  const params = new URLSearchParams(window.location.search);
  const val = params.get("colors");
  return val === "1" || val === "true";
};

function applyVarsToDocument(vars: Record<string, string>) {
  const root = document.documentElement;
  for (const [k, v] of Object.entries(vars)) {
    root.style.setProperty(k, v);
  }
  window.dispatchEvent(new CustomEvent("nikkah-theme-change"));
}

function ColorStudioPanel({ defaultPreset }: { defaultPreset: ThemePresetId }) {
  const baseVars = getThemeCssVars(defaultPreset);

  const [colors, setColors] = useState<Record<string, string>>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, string>;
        return { ...baseVars, ...parsed };
      }
    } catch {
      // Ignore storage failures
    }
    return baseVars;
  });

  const [isOpen, setIsOpen] = useState(true);
  const [activePreset, setActivePreset] = useState<string>(defaultPreset);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    applyVarsToDocument(colors);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(colors));
    } catch {
      // Ignore storage failures
    }
  }, [colors]);

  const handleColorChange = (cssVar: string, nextValue: string) => {
    setActivePreset("custom");
    setColors((prev) => ({ ...prev, [cssVar]: nextValue.toUpperCase() }));
  };

  const handleApplyPreset = (presetId: ThemePresetId) => {
    const vars = getThemeCssVars(presetId);
    setActivePreset(presetId);
    setColors(vars);
  };

  const handleReset = () => {
    const vars = getThemeCssVars(defaultPreset);
    setActivePreset(defaultPreset);
    setColors(vars);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  const handleCopyConfig = async () => {
    const lines = COLOR_GROUPS.flatMap((g) => g.fields).map(
      (f) => `    ${f.tokenKey}: "${colors[f.cssVar] ?? ""}",`
    );
    const snippet = `{\n${lines.join("\n")}\n}`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy unavailable
    }
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-[70] flex items-center gap-2 px-4 py-2.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold shadow-[0_10px_28px_rgba(35,24,10,0.28)] cursor-pointer transition-transform hover:scale-[1.03]"
        style={{
          backgroundColor: "#FFFDF8",
          color: "#3D3426",
          border: "1px solid rgba(176,141,76,0.7)",
        }}
      >
        <span
          className="w-3 h-3 rounded-full border border-[#8A6A32]/40"
          style={{
            background: `linear-gradient(135deg, ${colors["--bg"]}, ${colors["--gold"]})`,
          }}
        />
        Colors
      </button>
    );
  }

  return (
    <aside
      aria-label="Invitation Color Adjuster"
      className="fixed top-4 left-4 z-[70] w-[min(92vw,348px)] max-h-[82dvh] flex flex-col rounded-2xl shadow-[0_24px_64px_rgba(24,18,10,0.34)] overflow-hidden font-sans"
      style={{
        backgroundColor: "#FFFDF8",
        color: "#3D3426",
        border: "1px solid rgba(176,141,76,0.6)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 shrink-0"
        style={{
          backgroundColor: "#FAF6EE",
          borderBottom: "1px solid rgba(176,141,76,0.25)",
        }}
      >
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6A32]">
            Color Adjuster
          </p>
          <p className="text-[11px] text-[#6B5D47]">
            Live preview only (?colors=1)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Minimize color adjuster"
          className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-[#6B5D47] hover:bg-[#EDE2CE]/60 cursor-pointer"
        >
          Minimize
        </button>
      </div>

      {/* Scrollable Presets + Pickers */}
      <div className="overflow-y-auto px-4 py-3 space-y-4">
        {/* Built-in Presets */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B5D47] mb-2">
            Presets
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(THEME_PRESETS) as ThemePresetId[]).map((id) => {
              const p = THEME_PRESETS[id];
              const active = activePreset === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleApplyPreset(id)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? "#8A6A32" : "#FAF6EE",
                    color: active ? "#FFFDF8" : "#3D3426",
                    border: "1px solid rgba(176,141,76,0.45)",
                  }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: p.bg }}
                  />
                  {p.name.split(" & ")[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Token Color Pickers */}
        {COLOR_GROUPS.map((group) => (
          <div key={group.title} className="space-y-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A6A32] pt-1 border-t border-[#B08D4C]/20">
              {group.title}
            </p>
            <div className="space-y-1.5">
              {group.fields.map((field) => {
                const rawVal = colors[field.cssVar] ?? "#FAF6EE";
                const pickerVal = HEX6_RE.test(rawVal) ? rawVal : "#FAF6EE";
                return (
                  <div
                    key={field.cssVar}
                    className="flex items-center justify-between gap-2 text-[12px]"
                  >
                    <label
                      htmlFor={`picker-${field.tokenKey}`}
                      className="text-[#3D3426] truncate flex-1"
                    >
                      {field.label}
                    </label>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <input
                        id={`picker-${field.tokenKey}`}
                        type="color"
                        value={pickerVal}
                        onChange={(e) =>
                          handleColorChange(field.cssVar, e.target.value)
                        }
                        className="w-7 h-7 rounded-md cursor-pointer border border-[#B08D4C]/40 bg-transparent p-0"
                      />
                      <input
                        type="text"
                        aria-label={`${field.label} hex code`}
                        value={rawVal}
                        onChange={(e) =>
                          handleColorChange(field.cssVar, e.target.value)
                        }
                        maxLength={7}
                        className="w-[74px] px-1.5 py-1 rounded border border-[#B08D4C]/40 bg-[#FAF6EE] text-[11px] font-mono text-[#3D3426] uppercase focus:outline-none focus:border-[#8A6A32]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      <div
        className="flex items-center justify-between gap-2 px-4 py-2.5 shrink-0"
        style={{
          backgroundColor: "#FAF6EE",
          borderTop: "1px solid rgba(176,141,76,0.25)",
        }}
      >
        <button
          type="button"
          onClick={handleReset}
          className="px-3 py-1.5 rounded-lg text-[11px] font-medium text-[#6B5D47] border border-[#B08D4C]/45 hover:bg-[#EDE2CE]/60 cursor-pointer"
        >
          Reset Default
        </button>
        <button
          type="button"
          onClick={handleCopyConfig}
          className="flex-1 px-3 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-[0.12em] cursor-pointer transition-colors"
          style={{
            backgroundColor: copied ? "#2E6F40" : "#8A6A32",
            color: "#FFFDF8",
          }}
        >
          {copied ? "Copied Palette!" : "Copy Config"}
        </button>
      </div>
    </aside>
  );
}

export function ColorStudio({
  defaultPreset,
}: {
  defaultPreset: ThemePresetId;
}) {
  const isEnabled = useSyncExternalStore(
    subscribeEmpty,
    getClientEnabled,
    getServerDisabled
  );

  if (!isEnabled) return null;
  return <ColorStudioPanel defaultPreset={defaultPreset} />;
}
