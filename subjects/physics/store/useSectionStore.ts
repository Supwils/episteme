import { createContext, useContext, useSyncExternalStore } from "react";
import { createStore } from "zustand/vanilla";
import {
  SECTIONS,
  inferSectionFromTier,
  tierFromRoutePath,
  type SectionId,
} from "@/subjects/physics/lib/section";
import type { AnyTierId, TransitionKind } from "@/subjects/physics/lib/tier";

/**
 * Cross-section navigation store. State shape is a superset of the
 * legacy useUniverseStore so existing call sites that read `currentTier`
 * or `transition` keep working without code changes.
 *
 * Design: docs/design/10-section-architecture.md §5
 */

type Transition = {
  active: boolean;
  from: AnyTierId | null;
  to: AnyTierId | null;
  kind: TransitionKind | null;
  /** 0..1 during the transition. */
  progress: number;
};

type State = {
  section: SectionId;
  currentTier: AnyTierId;
  /** Id of the object the user has focused (drillable target). */
  targetObjectId: string | null;
  transition: Transition;
  /** Active page within a physics tier (0-indexed). Resets on tier change. */
  physicsPage: number;

  setSection: (section: SectionId, tier?: AnyTierId) => void;
  setTier: (tier: AnyTierId) => void;
  setTarget: (id: string | null) => void;
  startTransition: (from: AnyTierId, to: AnyTierId, kind: TransitionKind) => void;
  setTransitionProgress: (progress: number) => void;
  finishTransition: () => void;
  cancelTransition: () => void;
  setPhysicsPage: (page: number) => void;
};

const IDLE_TRANSITION: Readonly<Transition> = Object.freeze({
  active: false,
  from: null,
  to: null,
  kind: null,
  progress: 0,
});

// A hard load of a tier route has to start on that tier: the server rendered the
// HUD on it, and the page's useSyncTier effect only runs after hydration has
// painted. Everywhere else (server, soft navigation, tests) T0 stands in until
// that effect syncs the store.
const bootTier: AnyTierId =
  (typeof window === "undefined" ? null : tierFromRoutePath(window.location.pathname)) ?? "T0";

const sectionStore = createStore<State>()((set) => ({
  section: inferSectionFromTier(bootTier),
  currentTier: bootTier,
  targetObjectId: null,
  transition: IDLE_TRANSITION,
  physicsPage: 0,

  setSection: (section, tier) =>
    set((state) => {
      const cfg = SECTIONS[section];
      const targetTier =
        tier ?? (cfg.isOwnedTier(state.currentTier) ? state.currentTier : cfg.defaultTier);
      return { section, currentTier: targetTier as AnyTierId, physicsPage: 0 };
    }),

  setTier: (currentTier) =>
    set((state) => {
      // If the tier belongs to another section, auto-switch section too
      const owningSection = SECTIONS.physics.isOwnedTier(currentTier) ? "physics" : "universe";
      return owningSection === state.section
        ? { currentTier, transition: IDLE_TRANSITION, physicsPage: 0 }
        : { section: owningSection, currentTier, transition: IDLE_TRANSITION, physicsPage: 0 };
    }),

  setTarget: (targetObjectId) => set({ targetObjectId }),

  startTransition: (from, to, kind) =>
    set({ transition: { active: true, from, to, kind, progress: 0 } }),

  setTransitionProgress: (progress) =>
    set((state) => ({
      transition: state.transition.active ? { ...state.transition, progress } : state.transition,
    })),

  finishTransition: () =>
    set((state) => {
      if (!state.transition.active) return state;
      return {
        currentTier: state.transition.to ?? state.currentTier,
        transition: IDLE_TRANSITION,
        physicsPage: 0,
      };
    }),

  cancelTransition: () => set({ transition: IDLE_TRANSITION }),

  setPhysicsPage: (physicsPage) => set({ physicsPage }),
}));

/**
 * The tier a shell's server HTML was rendered on. The store is one module
 * instance shared by every request, so the server cannot keep a route in it:
 * the tier layouts provide the route's tier here instead (TierRouteProvider).
 * It is read only as the server / hydration snapshot, never after hydration.
 */
export const RouteTierContext = createContext<AnyTierId | null>(null);

// Cached per tier: useSyncExternalStore needs a stable server snapshot.
const routeSnapshots = new Map<AnyTierId, State>();

function snapshotOnRoute(tier: AnyTierId): State {
  let snapshot = routeSnapshots.get(tier);
  if (!snapshot) {
    snapshot = {
      ...sectionStore.getInitialState(),
      section: inferSectionFromTier(tier),
      currentTier: tier,
    };
    routeSnapshots.set(tier, snapshot);
  }
  return snapshot;
}

function useSectionState<T>(selector: (state: State) => T): T {
  const routeTier = useContext(RouteTierContext);
  return useSyncExternalStore(
    sectionStore.subscribe,
    () => selector(sectionStore.getState()),
    () => selector(routeTier ? snapshotOnRoute(routeTier) : sectionStore.getInitialState())
  );
}

export const useSectionStore = Object.assign(useSectionState, sectionStore);
