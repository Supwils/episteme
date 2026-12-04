// @vitest-environment happy-dom
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HudShell } from "@/subjects/physics/components/hud/HudShell";
import { SubjectCard } from "@/subjects/physics/components/hud/SubjectCard";
import { KnowledgePanel } from "@/subjects/physics/components/knowledge/KnowledgePanel";
import { PHYSICS_TIER_ORDER } from "@/subjects/physics/lib/physics-tier";
import { TIER_ORDER, type AnyTierId } from "@/subjects/physics/lib/tier";
import {
  hasContentForTier,
  loadTierContent,
  useTierContent,
} from "@/subjects/physics/lib/tier-content";
import { useUiStore } from "@/subjects/physics/store/useUiStore";
import { useUniverseStore } from "@/subjects/physics/store/useUniverseStore";

// Holds the P7 chunk back so a test can observe the HUD while it is in flight.
const p7Chunk = vi.hoisted(() => {
  let release = () => {};
  const released = new Promise<void>((resolve) => {
    release = resolve;
  });
  return { release, released };
});

vi.mock("@/content/universe-physics/physics/P7-standard-model", async (importOriginal) => {
  await p7Chunk.released;
  return importOriginal();
});

vi.mock("next/navigation", () => ({
  usePathname: () => "/universe-physics/universe/handwritten/solar-system",
  useRouter: () => ({ push: vi.fn() }),
}));

const ALL_TIERS: AnyTierId[] = [...TIER_ORDER, ...PHYSICS_TIER_ORDER];

function ContentProbe({ tier }: { tier: AnyTierId }) {
  return <p>{useTierContent(tier)?.name.primary}</p>;
}

beforeEach(() => {
  useUniverseStore.setState(useUniverseStore.getInitialState(), true);
  useUiStore.setState(useUiStore.getInitialState(), true);
});

afterEach(cleanup);

// Loaded content is cached for the module's lifetime, so each case uses tiers
// no earlier case has touched; the all-tier check runs last.
describe("HUD with per-tier content", () => {
  it("serves the store's initial tier synchronously, as server rendering needs", () => {
    const initialTier = useUniverseStore.getInitialState().currentTier;
    // No Suspense boundary: a suspending first render would leave this empty.
    render(<ContentProbe tier={initialTier} />);

    expect(screen.getByText("可见宇宙")).toBeTruthy();
  });

  it("keeps the previous card until the next tier's content has loaded", async () => {
    render(<SubjectCard />);
    expect(screen.getByRole("heading").textContent).toBe("Observable Universe");

    await act(async () => useUniverseStore.getState().setSection("physics", "P7"));
    // Not blank and not the content-less "pending" variant while P7 loads.
    expect(screen.getByRole("heading").textContent).toBe("Observable Universe");
    expect(screen.queryByText("atlas pending")).toBeNull();

    p7Chunk.release();
    expect(await screen.findByRole("heading", { name: "Standard Model & QFT" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /open atlas/ }).getAttribute("data-atlas-tier")).toBe(
      "P7"
    );
  });

  it("mounts the 3D HUD card on a tier that is not loaded yet", async () => {
    useUniverseStore.getState().setTier("T2");
    await act(async () => {
      render(<HudShell />);
    });

    expect(await screen.findByRole("heading", { name: "Laniakea Supercluster" })).toBeTruthy();
  });

  it("switches an open marker panel to a cross-linked tier instead of closing it", async () => {
    useUniverseStore.getState().setTier("T6");
    render(<KnowledgePanel />);

    await act(async () => useUiStore.getState().openPanel("sun", "T6"));
    expect(await screen.findByRole("dialog", { name: "太阳详情" })).toBeTruthy();

    // RelatedTiers.go(): tier and panel request change in the same tick.
    await act(async () => {
      useUniverseStore.getState().setTier("T5");
      useUiStore.getState().openPanel("T5");
    });

    expect(
      await screen.findByRole("dialog", { name: "Stellar Neighborhood knowledge atlas" })
    ).toBeTruthy();
    expect(useUiStore.getState().panelOpen).toBe(true);
  });
});

describe("tier content registry", () => {
  it("resolves every tier to its own content file", async () => {
    p7Chunk.release();
    for (const tier of ALL_TIERS) {
      expect(hasContentForTier(tier)).toBe(true);
      expect((await loadTierContent(tier)).tier).toBe(tier);
    }
    expect(hasContentForTier("P9" as AnyTierId)).toBe(false);
  });
});
