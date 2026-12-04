// @vitest-environment happy-dom
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HudShell } from "@/subjects/physics/components/hud/HudShell";
import { SubjectCard } from "@/subjects/physics/components/hud/SubjectCard";
import { TierRouteProvider } from "@/subjects/physics/components/hud/TierRouteProvider";
import { KnowledgePanel } from "@/subjects/physics/components/knowledge/KnowledgePanel";
import { PHYSICS_TIER_ORDER } from "@/subjects/physics/lib/physics-tier";
import type { TierCards } from "@/subjects/physics/lib/tier-card";
import { TIER_ORDER, type AnyTierId } from "@/subjects/physics/lib/tier";
import { hasContentForTier, loadTierContent } from "@/subjects/physics/lib/tier-content";
import { useUiStore } from "@/subjects/physics/store/useUiStore";
import { useUniverseStore } from "@/subjects/physics/store/useUniverseStore";

// Holds the P7 chunk back so a test can observe the HUD while it cannot load.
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

// What a server layout hands the shell; written out because importing the P7
// file here would wait on the held chunk.
const CARDS: TierCards = {
  T0: { name: { primary: "可见宇宙", latin: "Observable Universe" }, tagline: "t0", dataCards: [] },
  T2: {
    name: { primary: "超星系团", latin: "Laniakea Supercluster" },
    tagline: "t2",
    dataCards: [],
  },
  P7: {
    name: { primary: "标准模型", latin: "Standard Model & QFT" },
    tagline: "p7",
    dataCards: [],
  },
};

beforeEach(() => {
  useUniverseStore.setState(useUniverseStore.getInitialState(), true);
  useUiStore.setState(useUiStore.getInitialState(), true);
});

afterEach(cleanup);

// Loaded content is cached for the module's lifetime, so each case uses tiers
// no earlier case has touched; the all-tier check runs last.
describe("HUD with per-tier content", () => {
  it("shows a tier's card from the layout's cards while its atlas chunk cannot load", async () => {
    render(
      <TierRouteProvider cards={CARDS}>
        <SubjectCard />
      </TierRouteProvider>
    );
    expect(screen.getByRole("heading").textContent).toBe("Observable Universe");

    // The P7 chunk is still held: the card must not wait for it.
    await act(async () => useUniverseStore.getState().setSection("physics", "P7"));
    expect(screen.getByRole("heading").textContent).toBe("Standard Model & QFT");
    expect(screen.getByRole("button", { name: /open atlas/ }).getAttribute("data-atlas-tier")).toBe(
      "P7"
    );
  });

  it("mounts the 3D HUD card on the store's tier without a Suspense fallback", () => {
    useUniverseStore.getState().setTier("T2");
    render(
      <TierRouteProvider cards={CARDS}>
        <HudShell />
      </TierRouteProvider>
    );

    expect(screen.getByRole("heading", { name: "Laniakea Supercluster" })).toBeTruthy();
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
