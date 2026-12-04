import type { ReactNode } from "react";
import { TierRouteProvider } from "@/subjects/physics/components/hud/TierRouteProvider";
import { PhysicsShell } from "./_shell/PhysicsShell";
import { PHYSICS_TIER_CARDS } from "./_shell/tier-cards";

export default function PhysicsLayout({ children }: { children: ReactNode }) {
  return (
    <TierRouteProvider cards={PHYSICS_TIER_CARDS}>
      <PhysicsShell>{children}</PhysicsShell>
    </TierRouteProvider>
  );
}
