import type { ReactNode } from "react";
import { TierRouteProvider } from "@/subjects/physics/components/hud/TierRouteProvider";
import { UniverseShell } from "./_shell/UniverseShell";
import { TierReading } from "../_components/TierReading";
import { UNIVERSE_TIER_CARDS, UNIVERSE_TIER_EXCERPTS } from "./_shell/tier-cards";

export default function UniverseLayout({ children }: { children: ReactNode }) {
  return (
    <TierRouteProvider cards={UNIVERSE_TIER_CARDS}>
      <div className="physics-tier-interactive contents">
        <UniverseShell>{children}</UniverseShell>
      </div>
      <TierReading cards={UNIVERSE_TIER_CARDS} excerpts={UNIVERSE_TIER_EXCERPTS} />
    </TierRouteProvider>
  );
}
