"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { cn } from "@/subjects/physics/lib/cn";
import { getSectionConfig, getSectionFromPath } from "@/subjects/physics/lib/section";
import { hasContentForTier } from "@/subjects/physics/lib/tier-content";
import { useUniverseStore } from "@/subjects/physics/store/useUniverseStore";
import { useSelectTier } from "./useSelectTier";

/** The phone's tier picker: one scrolling row of names. */
export function MobileTierStrip({ className }: { className?: string }) {
  const section = getSectionFromPath(usePathname() ?? "");
  const cfg = getSectionConfig(section);
  const currentTier = useUniverseStore((state) => state.currentTier);
  const selectTier = useSelectTier();
  const strip = useRef<HTMLElement>(null);

  useEffect(() => {
    const row = strip.current;
    const active = row?.querySelector<HTMLElement>("[aria-current]");
    if (row && active)
      row.scrollLeft = active.offsetLeft - (row.clientWidth - active.offsetWidth) / 2;
  }, [currentTier]);

  return (
    <nav
      ref={strip}
      aria-label={section === "universe" ? "选择尺度" : "选择主题"}
      className={cn("relative flex overflow-x-auto md:hidden", className)}
    >
      {cfg.tierOrder.map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => selectTier(id)}
          disabled={!hasContentForTier(id)}
          aria-current={id === currentTier ? "true" : undefined}
          className={cn(
            "min-h-11 shrink-0 border-b-2 px-3 text-sm transition-colors",
            id === currentTier
              ? "border-accent-warm text-fg-primary font-semibold"
              : "text-fg-secondary border-transparent"
          )}
        >
          {cfg.tiers[id]!.shortLabel}
        </button>
      ))}
    </nav>
  );
}
