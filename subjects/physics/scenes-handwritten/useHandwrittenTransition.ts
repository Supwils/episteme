"use client";

import { prefersReducedMotion } from "@/lib/a11y";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { getSectionRoute, inferSectionFromTier } from "@/subjects/physics/lib/section";
import type { AnyTierId } from "@/subjects/physics/lib/tier";
import { SECTIONS } from "@/subjects/physics/lib/section";
import { useUniverseStore } from "@/subjects/physics/store/useUniverseStore";

const TRANSITION_DURATION_MS = 1500;

/**
 * Handwritten counterpart to 3D camera transitions: rAF-driven opacity
 * cross-fade that drives useUniverseStore.transition.progress, lets the
 * shared HUD subscribe to the same transition state, and keeps the URL
 * authoritative via Next router.push.
 *
 * Section-aware: figures out which section owns the target tier and
 * routes via getSectionRoute so the hook can be reused for universe
 * handwritten and physics scenes interchangeably.
 */
export function useHandwrittenTransition() {
  const router = useRouter();
  const cancelOwned = useRef<(() => void) | null>(null);
  useEffect(() => () => cancelOwned.current?.(), []);

  return useCallback(
    (target: AnyTierId) => {
      const store = useUniverseStore.getState();
      const { currentTier } = store;
      if (store.transition.active || target === currentTier) return;

      cancelOwned.current?.();
      const targetSection = inferSectionFromTier(target);
      const href = getSectionRoute(targetSection, target, "handwritten");
      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }

      const kind = SECTIONS[targetSection].transitionKind(currentTier, target);
      store.startTransition(currentTier, target, kind);
      router.push(href);

      const start = performance.now();
      let owned = useUniverseStore.getState().transition;
      const tick = (now: number) => {
        const state = useUniverseStore.getState();
        if (state.transition !== owned) {
          cancelOwned.current = null;
          return;
        }
        const progress = Math.min(1, (now - start) / TRANSITION_DURATION_MS);
        if (progress < 1) {
          state.setTransitionProgress(progress);
          owned = useUniverseStore.getState().transition;
          frame = requestAnimationFrame(tick);
        } else {
          cancelOwned.current = null;
          state.finishTransition();
        }
      };
      let frame = requestAnimationFrame(tick);
      cancelOwned.current = () => {
        cancelAnimationFrame(frame);
        cancelOwned.current = null;
        const state = useUniverseStore.getState();
        if (state.transition === owned) state.cancelTransition();
      };
    },
    [router]
  );
}
