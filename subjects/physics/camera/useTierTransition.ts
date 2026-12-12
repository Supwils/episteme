"use client";

import type gsap from "gsap";
import { useCallback, useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/a11y";
import {
  isUniverseTierId,
  tierIndex,
  transitionKind,
  type AnyTierId,
  type TransitionKind,
  type UniverseTierId,
} from "@/subjects/physics/lib/tier";
import { useUniverseStore } from "@/subjects/physics/store/useUniverseStore";
import { getCameraRig } from "./cameraRegistry";
import { TIER_DEFAULT_DISTANCE } from "./tierFraming";

const DURATION_SEC: Record<TransitionKind, number> = {
  zoom: 1.2,
  dissolve: 1.5,
  tunnel: 1.8,
};

const REDUCED_DURATION_SEC = 0.2;

/** How much to dolly inward (positive) or outward (negative) during dissolve. */
const DISSOLVE_DOLLY = 0.18;

/** How much to spin around the orbit target during tunnel. */
const TUNNEL_SPIN_RAD = 0.55;

// The shared HUD mounts this hook on the SVG-only shells too, where no camera
// exists. Loading gsap on demand keeps it (and three.js) out of their initial
// JS; on 3D routes the CameraRig chunk has already loaded the same module.
const loadGsap = () => import("gsap").then((module) => module.default);

/**
 * Hook returning a `goTo(tier)` function that orchestrates the three
 * transition kinds via a GSAP timeline. The timeline drives the store's
 * transition progress (the scene swap, knowledge-panel pulses, HUD
 * overlays all key off it) while a parallel camera animation runs on
 * the persistent rig so the user feels motion across the cut.
 *
 *   • zoom: camera flies between current and the new tier's comfort
 *     distance over the full duration (scenes are similar-scale, the
 *     ramp is the entire effect).
 *   • dissolve: camera dollies slightly toward the orbit target — going
 *     deeper feels like pressing in, going up feels like pulling back.
 *   • tunnel: camera spins around the target so the TunnelOverlay
 *     covers a visible camera move; at the end, settleForTier snaps to
 *     the new tier's comfort framing (hidden under the overlay).
 *
 * `prefers-reduced-motion` short-circuits to a 200 ms fade and only the
 * settle step runs on the camera (no spin / dolly).
 */
export function useTierTransition() {
  const cancelOwned = useRef<(() => void) | null>(null);
  useEffect(() => () => cancelOwned.current?.(), []);

  return useCallback((to: AnyTierId) => {
    // This hook only orchestrates universe 3D camera moves. Cross-section
    // navigation goes through useHandwrittenTransition + section router.
    if (!isUniverseTierId(to)) return;
    const targetUniv = to as UniverseTierId;
    const store = useUniverseStore.getState();
    if (store.transition.active) return;
    const from = store.currentTier;
    if (from === targetUniv) return;
    if (!isUniverseTierId(from)) return;
    const fromUniv = from as UniverseTierId;

    const kind = transitionKind(fromUniv, targetUniv);
    // Mark the transition synchronously so a second click cannot start another
    // one while the animation module is still resolving.
    cancelOwned.current?.();
    store.startTransition(fromUniv, targetUniv, kind);

    let owned = useUniverseStore.getState().transition;
    let timeline: gsap.core.Timeline | undefined;
    const isCurrent = () => useUniverseStore.getState().transition === owned;
    const cancel = () => {
      if (cancelOwned.current === cancel) cancelOwned.current = null;
      timeline?.kill();
      timeline = undefined;
      if (isCurrent()) useUniverseStore.getState().cancelTransition();
    };
    cancelOwned.current = cancel;

    const onProgress = (progress: number) => {
      if (!isCurrent()) {
        cancel();
        return;
      }
      useUniverseStore.getState().setTransitionProgress(progress);
      owned = useUniverseStore.getState().transition;
    };
    const finish = () => {
      if (!isCurrent()) return false;
      cancelOwned.current = null;
      useUniverseStore.getState().finishTransition();
      return true;
    };

    // One catch for both a failed import and a throw while the animation is
    // set up: either would otherwise leave the transition marked as running.
    void loadGsap()
      .then((gsapApi) => {
        if (isCurrent()) {
          timeline = animateTransition(gsapApi, fromUniv, targetUniv, kind, onProgress, finish);
        }
      })
      .catch(() => {
        if (finish()) getCameraRig()?.settleForTier(targetUniv, 0);
      });
  }, []);
}

function animateTransition(
  gsapApi: typeof gsap,
  from: UniverseTierId,
  to: UniverseTierId,
  kind: TransitionKind,
  onProgress: (progress: number) => void,
  finish: () => boolean
) {
  const reduced = prefersReducedMotion();
  const duration = reduced ? REDUCED_DURATION_SEC : DURATION_SEC[kind];

  const rig = getCameraRig();
  if (rig && !reduced) {
    const goingDeeper = tierIndex(to) > tierIndex(from);
    if (kind === "dissolve") {
      rig.dollyBy(goingDeeper ? DISSOLVE_DOLLY : -DISSOLVE_DOLLY, duration);
    } else if (kind === "tunnel") {
      rig.spinAroundTarget(TUNNEL_SPIN_RAD, duration);
    } else if (kind === "zoom") {
      rig.flyTo([0, 0, 0], TIER_DEFAULT_DISTANCE[to], { duration });
    }
  }

  const timeline = gsapApi.timeline({
    onUpdate(this: gsap.core.Timeline) {
      onProgress(this.progress());
    },
    onComplete: () => {
      if (finish() && rig && rig === getCameraRig()) {
        // Tunnel was hidden under the overlay → snap. The others get a
        // short blend so user-driven orbit doesn't pop.
        const settleDuration = kind === "tunnel" ? 0 : 0.35;
        rig.settleForTier(to, reduced ? 0 : settleDuration);
      }
    },
  });
  timeline.to({}, { duration, ease: "linear" });
  return timeline;
}
