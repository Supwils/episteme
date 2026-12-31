"use client";

import type { ReactNode } from "react";
import { HoverTooltip } from "@/subjects/physics/components/knowledge/HoverTooltip";
import { KnowledgePanel } from "@/subjects/physics/components/knowledge/KnowledgePanel";
import { HW_VIEWBOX_STRING } from "@/subjects/physics/lib/handwritten-coords";
import { HandwrittenDefs } from "@/subjects/physics/scenes-handwritten/shared/HandwrittenDefs";
import { PaperBackground } from "@/subjects/physics/scenes-handwritten/shared/PaperBackground";
import { useHandwrittenStore } from "@/subjects/physics/store/useHandwrittenStore";
import { KeyboardNav } from "./KeyboardNav";
import { MobileTierStrip } from "./MobileTierStrip";
import { SkipLink } from "./SkipLink";
import { SubjectCard } from "./SubjectCard";
import { TierAriaLive } from "./TierAriaLive";
import { TierRail } from "./TierRail";

/**
 * A hand-drawn sheet with its list of topics on one side and its explanation on
 * the other, so no control ever covers the drawing; a phone stacks and scrolls
 * them. The physics topics and the drawn universe share it.
 */
export function SheetShell({
  section,
  forceNight,
  sceneId,
  sceneLabel,
  scene,
  belowScene,
  settings,
  children,
}: {
  section: "physics" | "universe";
  forceNight?: boolean;
  sceneId: string;
  sceneLabel: string;
  scene: ReactNode;
  belowScene?: ReactNode;
  settings: ReactNode;
  children: ReactNode;
}) {
  const theme = useHandwrittenStore((state) => state.theme);

  return (
    <div
      data-section={section}
      data-hw-theme={theme}
      data-force-night={forceNight ? "true" : undefined}
      className="flex w-full flex-col overflow-y-auto md:grid md:grid-cols-[10rem_minmax(0,1fr)_minmax(15rem,20rem)] md:overflow-hidden"
      style={{ background: "var(--hw-bg)", color: "var(--hw-ink)" }}
    >
      <SkipLink targetId={sceneId} />
      <TierAriaLive />

      <TierRail className="hidden overflow-y-auto py-6 pl-4 md:block" />
      <MobileTierStrip className="border-fg-disabled/30 shrink-0 border-b px-1" />

      <div className="flex min-h-0 shrink-0 flex-col md:py-4">
        <svg
          id={sceneId}
          tabIndex={-1}
          className="aspect-square min-h-0 w-full focus:outline-none md:aspect-auto md:flex-1"
          viewBox={HW_VIEWBOX_STRING}
          preserveAspectRatio="xMidYMid meet"
          aria-label={sceneLabel}
        >
          <HandwrittenDefs />
          <PaperBackground />
          {scene}
        </svg>
        {belowScene}
      </div>

      <div className="flex flex-col px-5 pt-4 pb-6 md:overflow-y-auto md:px-6 md:pt-8">
        <SubjectCard />
        <div className="mt-4 flex flex-wrap gap-x-5 md:mt-auto">{settings}</div>
      </div>

      <HoverTooltip />
      <KnowledgePanel />
      <KeyboardNav />

      {/* The route pages only sync the tier; they draw nothing. */}
      <div className="hidden">{children}</div>
    </div>
  );
}

export function SheetSetting({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-fg-muted hover:text-fg-primary min-h-11 text-sm underline underline-offset-4"
    >
      {children}
    </button>
  );
}
