"use client";

import { MobileTierStrip } from "./MobileTierStrip";
import { SubjectCard } from "./SubjectCard";
import { TierRail } from "./TierRail";
import { TunnelOverlay } from "./TunnelOverlay";

/** The layer above the full-bleed 3D canvas: scale list, topic card, tunnel transition. */
export function HudShell() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-20">
        <TierRail className="hud-capsule pointer-events-auto absolute top-1/2 right-6 hidden -translate-y-1/2 py-3 pr-2 md:block" />
        <MobileTierStrip className="hud-capsule pointer-events-auto !absolute right-3 bottom-3 left-3" />
        <SubjectCard className="hud-capsule absolute right-3 bottom-20 left-3 !bg-black/90 p-4 md:right-auto md:bottom-8 md:left-8 md:w-96 md:p-5" />
      </div>
      <TunnelOverlay />
    </>
  );
}
