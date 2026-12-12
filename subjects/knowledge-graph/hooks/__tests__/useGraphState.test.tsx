// @vitest-environment happy-dom
import { act, cleanup, render, renderHook, screen } from "@testing-library/react";
import { useLayoutEffect, type ReactNode } from "react";
import type { GraphRenderer } from "@/lib/graph-engine";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { GraphEdge, GraphNode } from "../../data/types";
import { GraphDescriptionsContext } from "../../lib/graph-descriptions-context";
import { useGraphState, useIsMobile } from "../useGraphState";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const nodes: GraphNode[] = [
  {
    id: "physics:gravity",
    label: "引力",
    domain: "physics",
    type: "concept",
    slug: "gravity",
    tags: [],
    description: "",
  },
];
const edges: GraphEdge[] = [];

function openGraph() {
  let descriptions: ReadonlyMap<string, string> | null = null;
  const hook = renderHook(() => useGraphState(nodes, edges, false), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <GraphDescriptionsContext.Provider value={descriptions}>
        {children}
      </GraphDescriptionsContext.Provider>
    ),
  });
  return {
    ...hook,
    loadDescriptions() {
      descriptions = new Map([["physics:gravity", "物体之间的吸引作用"]]);
      hook.rerender();
    },
  };
}

it("uses the computed layout for minimap points without requiring a filter change", () => {
  const { result } = openGraph();
  const positions = new Map([[nodes[0]!.id, { x: 42, y: 19 }]]);
  act(() => {
    result.current.setLayoutPositions(positions);
    result.current.setIsLoading(false);
  });
  expect(result.current.minimapNodes).toEqual([{ x: 42, y: 19, domain: "physics" }]);
});

it("updates minimap viewport bounds after a canvas resize without a pan or zoom", () => {
  let resize: () => void = () => {};
  let height = 500;
  vi.stubGlobal("ResizeObserver", function (callback: () => void) {
    resize = callback;
    return { observe: vi.fn(), disconnect: vi.fn() };
  });
  function Viewport() {
    const state = useGraphState(nodes, edges, false);
    const { containerRef, rendererRef, setIsLoading } = state;
    useLayoutEffect(() => {
      Object.defineProperties(containerRef.current!, {
        clientWidth: { get: () => 600 },
        clientHeight: { get: () => height },
      });
      rendererRef.current = {
        screenToWorld: (x: number, y: number) => ({ x, y }),
      } as GraphRenderer;
      setIsLoading(false);
    }, [containerRef, rendererRef, setIsLoading]);
    return (
      <div ref={state.containerRef}>
        <output>{state.viewport.height}</output>
      </div>
    );
  }
  render(<Viewport />);
  act(() => resize());
  expect(screen.getByRole("status").textContent).toBe("500");

  height = 740;
  act(() => resize());
  expect(screen.getByRole("status").textContent).toBe("740");
});

describe("deferred graph descriptions", () => {
  it.each(["", "  "])("does not invalidate canvas search highlights for idle query %j", (query) => {
    const { result, loadDescriptions } = openGraph();
    act(() => result.current.setSearchQuery(query));
    const highlights = result.current.searchMatchedIds;
    const results = result.current.searchResults;

    loadDescriptions();

    expect(result.current.searchMatchedIds).toBe(highlights);
    expect(result.current.searchResults).toBe(results);
  });

  it("refreshes an active description search and clears its highlights when dismissed", () => {
    const { result, loadDescriptions } = openGraph();
    act(() => result.current.setSearchQuery("吸引作用"));
    expect(result.current.searchMatchedIds.size).toBe(0);

    loadDescriptions();

    expect(result.current.searchMatchedIds).toEqual(new Set(["physics:gravity"]));
    expect(result.current.searchResults[0]?.items[0]?.matchField).toBe("description");
    act(() => result.current.setSearchQuery(""));
    expect(result.current.searchMatchedIds.size).toBe(0);
    expect(result.current.searchResults).toEqual([]);
  });
});

describe("active graph filters", () => {
  const start: GraphNode = { ...nodes[0]!, id: "start", label: "Gravity well" };
  const bridge: GraphNode = { ...start, id: "bridge", domain: "medicine", label: "Gravity" };
  const end: GraphNode = { ...start, id: "end", label: "惯性" };
  const graphNodes = [start, bridge, end];
  const bridgeEdges: GraphEdge[] = [
    { source: start.id, target: bridge.id, type: "cross-reference" },
    { source: bridge.id, target: end.id, type: "cross-reference" },
  ];

  it("applies domain scope before ranking and limiting results and highlights", () => {
    const hiddenMatches = Array.from({ length: 30 }, (_, i) => ({ ...bridge, id: `hidden-${i}` }));
    const candidates = [...hiddenMatches, start];
    const { result } = renderHook(() => useGraphState(candidates, edges, false));
    act(() => {
      result.current.setActiveDomains(new Set(["physics"]));
      result.current.setSearchQuery("Gravity");
    });

    expect(
      result.current.searchResults.flatMap((group) => group.items.map(({ node }) => node.id))
    ).toEqual([start.id]);
    expect(result.current.searchMatchedIds).toEqual(new Set([start.id]));
  });

  it("recomputes a manual path when a middle node is hidden and restores it when visible", () => {
    const { result } = renderHook(() => useGraphState(graphNodes, bridgeEdges, false));
    act(() => result.current.handlePathFind(start.id, end.id));
    expect(result.current.pathResult).toEqual([start.id, bridge.id, end.id]);

    act(() => result.current.setActiveDomains(new Set(["physics"])));
    expect(result.current.pathResult).toBeNull();
    expect(result.current.highlightState.pathNodes).toEqual([]);

    act(() => result.current.setActiveDomains(new Set(["physics", "medicine"])));
    expect(result.current.pathResult).toEqual([start.id, bridge.id, end.id]);
  });

  it("uses only displayed edges for manual paths while leaving curated tour links available", () => {
    const direct: GraphEdge = { source: start.id, target: end.id, type: "hierarchy" };
    const graphEdges = [direct, ...bridgeEdges];
    const { result, rerender } = renderHook(
      ({ crossDomainOnly }) =>
        useGraphState(graphNodes, graphEdges, false, undefined, undefined, false, crossDomainOnly),
      { initialProps: { crossDomainOnly: false } }
    );
    act(() => result.current.handlePathFind(start.id, end.id));
    expect(result.current.pathResult).toEqual([start.id, end.id]);

    rerender({ crossDomainOnly: true });
    expect(result.current.filteredEdges).toEqual(bridgeEdges);
    expect(result.current.pathResult).toEqual([start.id, bridge.id, end.id]);

    act(() => result.current.handleTourSelect([start.id, end.id]));
    expect(result.current.pathResult).toEqual([start.id, end.id]);
    expect(result.current.pathStartId).toBeNull();
  });

  it("distinguishes a hidden endpoint from a disconnected pair and can clear the result", () => {
    const { result } = renderHook(() => useGraphState(graphNodes, bridgeEdges, false));
    act(() => result.current.handlePathFind(start.id, start.id));
    expect(result.current.pathStartId).toBeNull();
    act(() => result.current.handlePathFind(start.id, bridge.id));

    act(() => result.current.setActiveDomains(new Set(["physics"])));
    expect(result.current.pathEndpointsVisible).toBe(false);
    expect(result.current.pathResult).toBeNull();
    expect(result.current.pathStartId).toBe(start.id);

    act(() => result.current.handlePathClear());
    act(() => result.current.setActiveDomains(new Set(["physics", "medicine"])));
    expect(result.current.pathStartId).toBeNull();
    expect(result.current.pathResult).toBeNull();
  });

  it("clears the old connection when a tour cannot be joined by real edges", () => {
    const isolated = { ...start, id: "isolated" };
    const tourNodes = [...graphNodes, isolated];
    const { result } = renderHook(() => useGraphState(tourNodes, bridgeEdges, false));
    act(() => result.current.handlePathFind(start.id, end.id));
    expect(result.current.pathResult).toEqual([start.id, bridge.id, end.id]);

    act(() => result.current.handleTourSelect([start.id, bridge.id, isolated.id, end.id]));
    expect(result.current.pathResult).toBeNull();
    expect(result.current.highlightState.pathNodes).toEqual([]);

    act(() => result.current.handlePathFind(start.id, end.id));
    act(() => result.current.handleTourSelect([start.id, "missing"]));
    expect(result.current.pathStartId).toBeNull();
    expect(result.current.pathResult).toBeNull();
  });

  it("removes hidden neighbors and dismisses a selected node that leaves the graph", () => {
    const { result } = renderHook(() => useGraphState(graphNodes, bridgeEdges, false));
    act(() => result.current.setSelectedNodeId(start.id));
    expect(result.current.connectedNodes).toEqual([bridge]);

    act(() => result.current.setActiveDomains(new Set(["physics"])));
    expect(result.current.connectedNodes).toEqual([]);
    expect(result.current.connectedEdges).toEqual([]);

    act(() => result.current.setActiveDomains(new Set(["medicine"])));
    expect(result.current.selectedNode).toBeNull();
    act(() => result.current.setActiveDomains(new Set(["physics", "medicine"])));
    expect(result.current.selectedNode).toBeNull();
  });
});

describe("useIsMobile", () => {
  it("uses the current media query on the first client render", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      () =>
        ({
          matches: true,
          media: "(max-width: 768px)",
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as MediaQueryList
    );

    const { result } = renderHook(() => useIsMobile());

    expect(result.current).toBe(true);
  });
});

it("uses the long-pressed node for the tooltip connection count", () => {
  const other = { ...nodes[0]!, id: "other" };
  const graph = [...nodes, other];
  const links: GraphEdge[] = [{ source: nodes[0]!.id, target: other.id, type: "cross-reference" }];
  const { result } = renderHook(() => useGraphState(graph, links, true));
  act(() => result.current.setTooltipNode(other));
  expect(result.current.hoveredNodeConnectedCount).toBe(1);
});

it("dismisses hidden tooltips even when the domain is restored", () => {
  const { result } = openGraph();
  act(() => {
    result.current.setTooltipNode(nodes[0]!);
    result.current.setHoveredNodeId(nodes[0]!.id);
  });
  act(() => result.current.setActiveDomains(new Set(["history"])));
  act(() => result.current.setActiveDomains(new Set(["physics"])));
  expect(result.current.tooltipNode).toBeNull();
  expect(result.current.hoveredNodeId).toBeNull();
});

it("clears the announced selection so the same node can be announced again", () => {
  const { result } = openGraph();
  act(() => result.current.setSelectedNodeId(nodes[0]!.id));
  expect(result.current.announcerProps.selectedLabel).toBe("引力");
  act(() => result.current.setSelectedNodeId(null));
  expect(result.current.announcerProps.selectedLabel).toBeFalsy();
});
