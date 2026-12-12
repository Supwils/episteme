// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import type { GraphRenderer, RenderNode } from "@/lib/graph-engine";
import type { GraphNode } from "../../data/types";
import { useGraphAnimations } from "../useGraphAnimations";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function setup() {
  let tick: FrameRequestCallback | undefined;
  const frame = vi.fn((callback: FrameRequestCallback) => {
    tick = callback;
    return 1;
  });
  vi.stubGlobal("requestAnimationFrame", frame);
  const render = vi.fn();
  const rendererRef = { current: { render } as unknown as GraphRenderer };
  const positionsRef = { current: new Map([["p", { x: 10, y: 50 }]]) };
  const nodes = [{ id: "p", label: "光", type: "concept", domain: "physics" }] as GraphNode[];
  const active = new Set(["physics", "history"]);
  const hidden = new Set(["history"]);
  const hook = renderHook(
    ({ searchMatchedIds, activeDomains }) =>
      useGraphAnimations(nodes, [], null, null, {
        activeDomains,
        spreadOffsetsRef: { current: new Map() },
        rendererRef,
        positionsRef,
        layoutRef: { current: null },
        animFrameRef: { current: 0 },
        cancelAnimRef: { current: null },
        setClusterMode: vi.fn(),
        nodeDomainMap: new Map([["p", "physics"]]),
        pushRenderData: vi.fn(),
        reducedMotion: false,
        searchMatchedIds,
        nodeDepth: new Map([["p", -1]]),
      }),
    { initialProps: { searchMatchedIds: new Set<string>(), activeDomains: active } }
  );
  return {
    frame,
    hide: () => act(() => hook.result.current.handleDomainToggle("physics", active, hidden)),
    show: () => act(() => hook.result.current.handleDomainToggle("physics", hidden, active)),
    search: () => hook.rerender({ searchMatchedIds: new Set(["p"]), activeDomains: active }),
    navigate: () => hook.rerender({ searchMatchedIds: new Set<string>(), activeDomains: hidden }),
    finish: () => {
      act(() => tick!(0));
      act(() => tick!(500));
      return render.mock.calls.at(-1)![0][0] as RenderNode;
    },
  };
}

it("does not schedule frame after frame for nodes already removed by the filter", () => {
  const view = setup();
  view.hide();
  expect(view.frame).not.toHaveBeenCalled();
});

it("keeps the latest search highlights while showing a domain", () => {
  const view = setup();
  view.show();
  view.search();
  expect(view.finish().searchMatched).toBe(true);
});

it("respects the depth of distant nodes when a fade finishes", () => {
  const view = setup();
  view.show();
  expect(view.finish().alpha).toBeCloseTo(0.38);
});

it("does not restore nodes hidden by URL navigation during a fade", () => {
  const view = setup();
  view.show();
  view.navigate();
  expect(view.finish()).toBeUndefined();
});

it("keeps both ends of a link attached to their spread nodes", async () => {
  const { toRenderEdges, toRenderNodes } = await import("../../lib/constants");
  const positions = new Map([
    ["a", { x: 0, y: 0 }],
    ["b", { x: 100, y: 20 }],
  ]);
  const offsets = new Map([["b", { x: 40, y: -5 }]]);
  const active = new Set(["physics"]);
  const nodes = ["a", "b"].map((id) => ({ id, domain: "physics", type: "concept" }) as GraphNode);
  const rendered = toRenderNodes(nodes, positions, null, "a", active, offsets);
  const edges = toRenderEdges(
    [{ source: "b", target: "a", type: "cross-reference" }],
    positions,
    active,
    new Map(nodes.map((n) => [n.id, n.domain])),
    undefined,
    undefined,
    offsets
  );
  expect(edges[0]).toMatchObject({ x1: rendered[1]!.x, y1: rendered[1]!.y, x2: 0, y2: 0 });
});
