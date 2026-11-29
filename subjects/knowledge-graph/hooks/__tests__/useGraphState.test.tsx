// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { GraphEdge, GraphNode } from "../../data/types";
import { GraphDescriptionsContext } from "../../lib/graph-descriptions-context";
import { useGraphState, useIsMobile } from "../useGraphState";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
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
