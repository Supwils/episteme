import type { ReactNode } from "react";
import { TierRouteProvider } from "@/subjects/physics/components/hud/TierRouteProvider";
import { UniverseShell } from "./_shell/UniverseShell";
import { UNIVERSE_TIER_CARDS } from "./_shell/tier-cards";

export default function UniverseLayout({ children }: { children: ReactNode }) {
  return (
    <TierRouteProvider cards={UNIVERSE_TIER_CARDS}>
      <UniverseShell>{children}</UniverseShell>
    </TierRouteProvider>
  );
}
