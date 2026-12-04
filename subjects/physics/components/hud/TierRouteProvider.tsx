"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useState, type ReactNode } from "react";
import { tierFromRoutePath } from "@/subjects/physics/lib/section";
import type { TierCard, TierCards } from "@/subjects/physics/lib/tier-card";
import type { AnyTierId } from "@/subjects/physics/lib/tier";
import { RouteTierContext } from "@/subjects/physics/store/useSectionStore";

const TierCardsContext = createContext<TierCards | null>(null);

/**
 * Wraps a tier shell with what its first render needs from the route: the tier
 * the URL names (the store's server / hydration snapshot) and the section's
 * card text from the server layout.
 */
export function TierRouteProvider({ cards, children }: { cards: TierCards; children: ReactNode }) {
  const pathname = usePathname() ?? "";
  // Fixed at mount: it must keep describing the server HTML for boundaries that
  // hydrate late, even if the reader has moved to another tier by then.
  const [routeTier] = useState(() => tierFromRoutePath(pathname));

  return (
    <RouteTierContext value={routeTier}>
      <TierCardsContext value={cards}>{children}</TierCardsContext>
    </RouteTierContext>
  );
}

export function useTierCard(tier: AnyTierId): TierCard | null {
  return useContext(TierCardsContext)?.[tier] ?? null;
}
