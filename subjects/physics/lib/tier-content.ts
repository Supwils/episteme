// Per-tier atlas content lookups. The TierContent *data* lives in content/
// (pure data); the lookup *logic* lives here so content/ stays free of runtime
// code (工程原则.md §三). Each tier is its own dynamic import because the HUD is
// shared by every tier route: a static registry shipped all 17 tiers with each.
import { use } from "react";
import initialTierContent from "@/content/universe-physics/cosmos/T0";
import type { TierContent } from "./content";
import type { AnyTierId } from "./tier";

type ContentModule = { default: TierContent };

const LOADERS: Record<AnyTierId, () => Promise<ContentModule>> = {
  T0: () => import("@/content/universe-physics/cosmos/T0"),
  T1: () => import("@/content/universe-physics/cosmos/T1"),
  T2: () => import("@/content/universe-physics/cosmos/T2"),
  T3: () => import("@/content/universe-physics/cosmos/T3"),
  T4: () => import("@/content/universe-physics/cosmos/T4"),
  T5: () => import("@/content/universe-physics/cosmos/T5"),
  T6: () => import("@/content/universe-physics/cosmos/T6"),
  T7: () => import("@/content/universe-physics/cosmos/T7"),
  P0: () => import("@/content/universe-physics/physics/P0-classical-mechanics"),
  P1: () => import("@/content/universe-physics/physics/P1-thermodynamics"),
  P2: () => import("@/content/universe-physics/physics/P2-electromagnetism"),
  P3: () => import("@/content/universe-physics/physics/P3-relativity"),
  P4: () => import("@/content/universe-physics/physics/P4-quantum-mechanics"),
  P5: () => import("@/content/universe-physics/physics/P5-atomic-molecular"),
  P6: () => import("@/content/universe-physics/physics/P6-nuclear-particle"),
  P7: () => import("@/content/universe-physics/physics/P7-standard-model"),
  P8: () => import("@/content/universe-physics/physics/P8-frontier"),
};

// The section store starts on T0 for every route, so the server render and the
// hydration of the shared HUD always read T0 synchronously. Keeping only that
// tier eager leaves the server HTML unchanged; the rest load on demand.
const loaded = new Map<AnyTierId, TierContent>([["T0", initialTierContent]]);
const pending = new Map<AnyTierId, Promise<TierContent>>();

export function hasContentForTier(tier: AnyTierId): boolean {
  return tier in LOADERS;
}

export function loadTierContent(tier: AnyTierId): Promise<TierContent> {
  const ready = loaded.get(tier);
  if (ready) return Promise.resolve(ready);
  const inFlight = pending.get(tier);
  if (inFlight) return inFlight;

  const request = LOADERS[tier]().then((module) => {
    loaded.set(tier, module.default);
    return module.default;
  });
  pending.set(tier, request);
  // A failed chunk request must not be cached, or an error-boundary retry
  // would keep receiving the same rejection.
  request.catch(() => pending.delete(tier));
  return request;
}

/**
 * Content for `tier`, suspending while its chunk loads. Callers render inside
 * a Suspense boundary; pair with useDeferredValue to keep the previous tier on
 * screen instead of the fallback.
 */
export function useTierContent(tier: AnyTierId | null): TierContent | null {
  if (tier === null || !hasContentForTier(tier)) return null;
  return loaded.get(tier) ?? use(loadTierContent(tier));
}
