import type { ReactNode } from "react";
import { TierRouteProvider } from "@/subjects/physics/components/hud/TierRouteProvider";
import { PhysicsShell } from "./_shell/PhysicsShell";
import { TierReading } from "../_components/TierReading";
import { PHYSICS_TIER_CARDS, PHYSICS_TIER_EXCERPTS } from "./_shell/tier-cards";

export default function PhysicsLayout({ children }: { children: ReactNode }) {
  return (
    <TierRouteProvider cards={PHYSICS_TIER_CARDS}>
      <div className="physics-tier-interactive contents">
        <PhysicsShell>{children}</PhysicsShell>
      </div>
      <TierReading cards={PHYSICS_TIER_CARDS} excerpts={PHYSICS_TIER_EXCERPTS} />
    </TierRouteProvider>
  );
}
