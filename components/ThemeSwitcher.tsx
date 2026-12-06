"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type Palette = "parchment" | "ice" | "swiss" | "forest";

const STORAGE_KEY = "site-palette";

const PALETTES: {
  id: Palette;
  label: string;
  title: string;
  activeBg: string;
  swatch: string;
}[] = [
  {
    id: "parchment",
    label: "Classic",
    title: "Classic — Forest & Ivory",
    activeBg: "bg-[#0d2e13]",
    swatch: "linear-gradient(135deg, #f5f0e4 45%, #0d2e13 55%)",
  },
  {
    id: "ice",
    label: "Ice",
    title: "Ice Blue & Academic Navy",
    activeBg: "bg-[#12315b]",
    swatch: "linear-gradient(135deg, #e8f1fb 45%, #2563eb 55%)",
  },
  {
    id: "swiss",
    label: "Swiss",
    title: "Swiss Grid — White, Black & Vermilion",
    activeBg: "bg-[#111111]",
    swatch: "linear-gradient(135deg, #ffffff 45%, #c8371d 55%)",
  },
  {
    id: "forest",
    label: "Forest",
    title: "Forest & Ivory — Deep Emerald, Ivory & Sage Editorial",
    activeBg: "bg-[#0d2e13]",
    swatch: "linear-gradient(135deg, #0d2e13 48%, #f5f0e4 52%)",
  },
];

export function ThemeSwitcher({ className }: { className?: string }) {
  const [palette, setPalette] = React.useState<Palette>("parchment");

  React.useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (
      current === "ice" ||
      current === "parchment" ||
      current === "swiss" ||
      current === "forest"
    ) {
      setPalette(current);
    }
  }, []);

  const select = (next: Palette) => {
    setPalette(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent("palette-change", { detail: next }));
  };

  return (
    <div
      role="group"
      aria-label="Design & color palette switcher"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-0.5 shadow-2xs",
        className
      )}
    >
      {PALETTES.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => select(p.id)}
          aria-pressed={palette === p.id}
          title={p.title}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2 py-1 text-[11.5px] font-medium transition-all duration-150",
            palette === p.id
              ? `${p.activeBg} text-white shadow-2xs`
              : "text-[var(--muted)] hover:text-[var(--ink)]"
          )}
        >
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/20"
            style={{ background: p.swatch }}
          />
          <span className="hidden xl:inline">{p.label}</span>
        </button>
      ))}
    </div>
  );
}
