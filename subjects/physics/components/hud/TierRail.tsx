"use client";

import { usePathname } from "next/navigation";
import { Fragment } from "react";
import { cn } from "@/subjects/physics/lib/cn";
import { getSectionConfig, getSectionFromPath } from "@/subjects/physics/lib/section";
import { hasContentForTier } from "@/subjects/physics/lib/tier-content";
import { useUniverseStore } from "@/subjects/physics/store/useUniverseStore";
import { useSelectTier } from "./useSelectTier";

const PHYSICS_GROUPS: Record<number, string> = { 0: "从日常出发", 3: "大学核心", 6: "研究前沿" };

/** The desktop list of tiers, by name. The parent decides whether it floats or is docked. */
export function TierRail({ className }: { className?: string }) {
  const section = getSectionFromPath(usePathname() ?? "");
  const cfg = getSectionConfig(section);
  const currentTier = useUniverseStore((state) => state.currentTier);
  const selectTier = useSelectTier();

  return (
    <nav aria-label={section === "universe" ? "宇宙尺度" : "物理主题"} className={className}>
      <ol className="flex flex-col">
        {cfg.tierOrder.map((id, index) => {
          const active = id === currentTier;
          const group = section === "physics" ? PHYSICS_GROUPS[index] : undefined;
          return (
            <Fragment key={id}>
              {group && (
                <li className="text-fg-muted mt-4 mb-1 px-3 text-xs first:mt-0">{group}</li>
              )}
              <li>
                <button
                  type="button"
                  onClick={() => selectTier(id)}
                  disabled={!hasContentForTier(id)}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "flex min-h-9 w-full items-center border-l-2 px-3 text-left text-sm transition-colors",
                    active
                      ? "border-accent-warm text-fg-primary font-semibold"
                      : "text-fg-secondary hover:text-fg-primary border-transparent"
                  )}
                >
                  {cfg.tiers[id]!.shortLabel}
                </button>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
