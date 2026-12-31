"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SheetSetting, SheetShell } from "@/subjects/physics/components/hud/SheetShell";
import { tierFromPathname, type UniverseTierId } from "@/subjects/physics/lib/tier";
import { ActiveHandwrittenScene } from "@/subjects/physics/scenes-handwritten/ActiveHandwrittenScene";
import { PaperGrid } from "@/subjects/physics/scenes-handwritten/shared/PaperGrid";
import { useHandwrittenStore } from "@/subjects/physics/store/useHandwrittenStore";

/** The universe scales as drawn sheets, for readers without WebGL or who want labels. */
export function HandwrittenShell({ children }: { children: ReactNode }) {
  const routeTier = tierFromPathname(usePathname() ?? "") ?? ("T0" satisfies UniverseTierId);
  const theme = useHandwrittenStore((state) => state.theme);
  const setTheme = useHandwrittenStore((state) => state.setTheme);
  const backdrop = useHandwrittenStore((state) => state.universeBackdrop);
  const setBackdrop = useHandwrittenStore((state) => state.setUniverseBackdrop);

  return (
    <SheetShell
      section="universe"
      sceneId="universe-scene"
      sceneLabel="本尺度的手绘示意图"
      scene={
        <>
          {/* The scenes keep their own stars; the grid only adds a layer below them. */}
          {backdrop === "grid" && <PaperGrid excludeInnerRadius={0} />}
          <ActiveHandwrittenScene initialTier={routeTier} />
        </>
      }
      settings={
        <>
          <SheetSetting onClick={() => setBackdrop(backdrop === "grid" ? "stars" : "grid")}>
            {backdrop === "grid" ? "隐藏网格" : "显示网格"}
          </SheetSetting>
          <SheetSetting onClick={() => setTheme(theme === "night" ? "day" : "night")}>
            {theme === "night" ? "换成蓝调底色" : "换成深空底色"}
          </SheetSetting>
        </>
      }
    >
      {children}
    </SheetShell>
  );
}
