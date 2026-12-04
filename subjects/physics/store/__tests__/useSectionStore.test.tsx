// @vitest-environment happy-dom
import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AnyTierId } from "@/subjects/physics/lib/tier";

type StoreModule = typeof import("../useSectionStore");

// The store reads the URL once, when its module is evaluated: each case loads
// a fresh copy at the URL it is about.
async function loadStoreAt(pathname: string): Promise<StoreModule> {
  window.history.replaceState(null, "", pathname);
  vi.resetModules();
  return import("../useSectionStore");
}

function probe({ RouteTierContext, useSectionStore }: StoreModule, routeTier: AnyTierId | null) {
  function Probe() {
    const section = useSectionStore((state) => state.section);
    const tier = useSectionStore((state) => state.currentTier);
    return <p>{`${section}/${tier}`}</p>;
  }
  return (
    <RouteTierContext value={routeTier}>
      <Probe />
    </RouteTierContext>
  );
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("section store boot", () => {
  it("starts a hard load on the tier its URL names", async () => {
    const physics = await loadStoreAt("/universe-physics/physics/quantum-mechanics");
    expect(physics.useSectionStore.getState()).toMatchObject({
      section: "physics",
      currentTier: "P4",
    });

    const handwritten = await loadStoreAt("/universe-physics/universe/handwritten/earth/");
    expect(handwritten.useSectionStore.getState()).toMatchObject({
      section: "universe",
      currentTier: "T7",
    });
  });

  it("falls back to T0 on a URL that is no tier route", async () => {
    // "frontier" is P8's slug, but this path is the research index.
    const store = await loadStoreAt("/universe-physics/frontier");
    expect(store.useSectionStore.getState()).toMatchObject({
      section: "universe",
      currentTier: "T0",
    });
  });
});

describe("section store hydration", () => {
  it("hydrates the route's tier without a mismatch, then follows the store", async () => {
    const store = await loadStoreAt("/universe-physics/physics/quantum-mechanics");
    const container = document.body.appendChild(document.createElement("div"));
    container.innerHTML = renderToString(probe(store, "P4"));
    expect(container.textContent).toBe("physics/P4");

    const recovered: unknown[] = [];
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    await act(async () => {
      hydrateRoot(container, probe(store, "P4"), {
        onRecoverableError: (error) => recovered.push(error),
      });
    });

    expect(recovered).toEqual([]);
    expect(consoleError).not.toHaveBeenCalled();
    expect(container.textContent).toBe("physics/P4");

    await act(async () => store.useSectionStore.getState().setTier("T2"));
    expect(container.textContent).toBe("universe/T2");
    consoleError.mockRestore();
  });

  it("keeps the store's own initial state as the snapshot outside a tier shell", async () => {
    const store = await loadStoreAt("/universe-physics");
    expect(renderToString(probe(store, null))).toContain("universe/T0");
  });
});
