"use client";

import { getPhysicsPageCount, isPhysicsTierId } from "@/subjects/physics/lib/physics-tier";
import { useUniverseStore } from "@/subjects/physics/store/useUniverseStore";

const BUTTON_CLASS =
  "text-fg-secondary hover:text-fg-primary aria-[current]:text-fg-primary aria-[current]:border-accent-warm flex h-11 min-w-11 items-center justify-center border-b-2 border-transparent px-2 text-sm tabular-nums transition-colors disabled:opacity-35";

/** Page selector for topics whose drawing spans several sheets; nothing for a single sheet. */
export function PhysicsPager() {
  const tier = useUniverseStore((state) => state.currentTier);
  const page = useUniverseStore((state) => state.physicsPage);
  const setPage = useUniverseStore((state) => state.setPhysicsPage);

  if (!isPhysicsTierId(tier)) return null;
  const total = getPhysicsPageCount(tier);
  if (total <= 1) return null;

  return (
    <nav aria-label="画页" className="flex items-center justify-center">
      <button
        type="button"
        onClick={() => setPage(page - 1)}
        disabled={page === 0}
        className={BUTTON_CLASS}
      >
        上一页
      </button>
      {Array.from({ length: total }, (_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => setPage(index)}
          aria-label={`第 ${index + 1} 页`}
          aria-current={index === page ? "page" : undefined}
          className={BUTTON_CLASS}
        >
          {index + 1}
        </button>
      ))}
      <button
        type="button"
        onClick={() => setPage(page + 1)}
        disabled={page === total - 1}
        className={BUTTON_CLASS}
      >
        下一页
      </button>
    </nav>
  );
}
