"use client";

import type { ReactNode } from "react";
import { PhysicsPager } from "@/subjects/physics/components/hud/PhysicsPager";
import { SheetSetting, SheetShell } from "@/subjects/physics/components/hud/SheetShell";
import { SwipePager } from "@/subjects/physics/components/hud/SwipePager";
import { ActivePhysicsHandwrittenScene } from "@/subjects/physics/scenes-handwritten/physics/ActivePhysicsHandwrittenScene";
import { useHandwrittenStore } from "@/subjects/physics/store/useHandwrittenStore";

/** The physics topics, one drawn sheet (or several pages) each. */
export function PhysicsShell({ children }: { children: ReactNode }) {
  const palette = useHandwrittenStore((state) => state.physicsPalette);
  const setPalette = useHandwrittenStore((state) => state.setPhysicsPalette);

  return (
    <SheetShell
      section="physics"
      forceNight={palette === "night"}
      sceneId="physics-scene"
      sceneLabel="本主题的手绘示意图"
      scene={<ActivePhysicsHandwrittenScene />}
      belowScene={<PhysicsPager />}
      settings={
        <SheetSetting onClick={() => setPalette(palette === "night" ? "paper" : "night")}>
          {palette === "night" ? "换成稿纸底色" : "换成深色底色"}
        </SheetSetting>
      }
    >
      <SwipePager />
      {children}
    </SheetShell>
  );
}
