"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTierTransition } from "@/subjects/physics/camera/useTierTransition";
import { getSectionFromPath, getSectionRoute } from "@/subjects/physics/lib/section";
import { isUniverseTierId, type AnyTierId } from "@/subjects/physics/lib/tier";
import { useHandwrittenTransition } from "@/subjects/physics/scenes-handwritten/useHandwrittenTransition";
import { useUniverseStore } from "@/subjects/physics/store/useUniverseStore";

/** Moves to a tier of the current section, by camera in 3D and by cross-fade elsewhere. */
export function useSelectTier() {
  const goTo3d = useTierTransition();
  const goToHandwritten = useHandwrittenTransition();
  const router = useRouter();
  const pathname = usePathname() ?? "";
  const currentTier = useUniverseStore((state) => state.currentTier);
  const transitionActive = useUniverseStore((state) => state.transition.active);
  const in3d =
    getSectionFromPath(pathname) === "universe" &&
    !pathname.startsWith("/universe-physics/universe/handwritten");

  return (id: AnyTierId) => {
    if (transitionActive || id === currentTier) return;
    if (!in3d) {
      goToHandwritten(id);
    } else if (isUniverseTierId(id)) {
      router.push(getSectionRoute("universe", id, "3d"));
      goTo3d(id);
    }
  };
}
