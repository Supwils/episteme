// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { animateFocus } from "@/lib/graph-engine";
import type { HighlightState, InteractionCallbacks, RenderNode } from "@/lib/graph-engine";
import type { GraphNode } from "../../data/types";
import { useGraphRenderer } from "../useGraphRenderer";

type Deps = Parameters<typeof useGraphRenderer>[10];
type RenderInput = Pick<
  Deps,
  "hoveredNodeId" | "selectedNodeId" | "activeDomains" | "searchMatchedIds"
>;
type RendererProbe = {
  crossDomainOnly: boolean;
  reducedMotion: boolean;
  destroyed: boolean;
  callbacks: InteractionCallbacks;
  highlight: HighlightState | null;
};
type LayoutResult = {
  type: string;
  id: number;
  positions: [string, { x: number; y: number }][];
};
type WorkerProbe = {
  requestId: number;
  onmessage: ((event: MessageEvent<LayoutResult>) => void) | null;
};

const probes = vi.hoisted(() => ({
  instances: [] as RendererProbe[],
  renderInputs: [] as RenderInput[],
  workers: [] as WorkerProbe[],
}));
vi.mock("@/lib/graph-engine", () => ({
  GraphRenderer: class {
    crossDomainOnly = false;
    reducedMotion = false;
    destroyed = false;
    callbacks: InteractionCallbacks = {};
    highlight: HighlightState | null = null;
    constructor() {
      probes.instances.push(this);
    }
    setCrossDomainOnly(value: boolean) {
      this.crossDomainOnly = value;
    }
    setReducedMotion(value: boolean) {
      this.reducedMotion = value;
    }
    setCallbacks(value: InteractionCallbacks) {
      this.callbacks = value;
    }
    setHighlight(value: HighlightState) {
      this.highlight = value;
    }
    setGuides() {}
    setTransform() {}
    render() {}
    destroy() {
      this.destroyed = true;
    }
  },
  animateEntrance: vi.fn(),
  animateFocus: vi.fn(() => () => {}),
  animateNodePositions: () => () => {},
}));
vi.mock("../../lib/constants", () => ({
  buildLayoutNodes: (nodes: unknown) => nodes,
  buildLayoutEdges: (edges: unknown) => edges,
  toRenderNodes: (...args: unknown[]) => {
    probes.renderInputs.push({
      hoveredNodeId: args[2] as Deps["hoveredNodeId"],
      selectedNodeId: args[3] as Deps["selectedNodeId"],
      activeDomains: args[4] as Deps["activeDomains"],
      searchMatchedIds: args[6] as Deps["searchMatchedIds"],
    });
    return args[0];
  },
  toRenderEdges: (edges: unknown) => edges,
}));

function fixture() {
  const nodes = [
    { id: "a", domain: "physics" },
    { id: "b", domain: "physics" },
  ] as GraphNode[];
  const edges: Parameters<typeof useGraphRenderer>[1] = [];
  const positions = new Map([
    ["a", { x: 0, y: 0 }],
    ["b", { x: 100, y: 100 }],
  ]);
  const ref = <T,>(current: T) => ({ current });
  const deps: Deps = {
    canvasRef: ref(document.createElement("canvas")),
    containerRef: ref(document.createElement("div")),
    rendererRef: ref(null),
    layoutRef: ref(null),
    positionsRef: ref(new Map()),
    animFrameRef: ref(0),
    cancelAnimRef: ref(null),
    spreadOffsetsRef: ref(new Map()),
    setIsLoading: vi.fn(),
    setHoveredNodeId: vi.fn(),
    setSelectedNodeId: vi.fn(),
    setZoom: vi.fn(),
    setOffsetX: vi.fn(),
    setOffsetY: vi.fn(),
    setTooltipNode: vi.fn(),
    setTooltipPos: vi.fn(),
    nodeMap: new Map(nodes.map((node) => [node.id, node])),
    activeDomains: new Set(["physics"]),
    nodeDomainMap: new Map(nodes.map((node) => [node.id, node.domain])),
    renderConfig: {} as Deps["renderConfig"],
    highlightState: { nodeIds: new Set(), edgeKeys: new Set(), pathNodes: [], dimAlpha: 1 },
    hoveredNodeId: null,
    selectedNodeId: null,
    reducedMotion: true,
    searchMatchedIds: new Set(),
    initialPositions: positions,
    crossDomainOnly: true,
  };
  return { nodes, edges, positions, deps };
}

type HookOptions = {
  cognitive?: boolean;
  initialFocus?: string;
  onNodeClick?: (node: GraphNode) => void;
  onNodeHover?: (node: GraphNode | null) => void;
};
function useFixtureGraph(f: ReturnType<typeof fixture>, deps = f.deps, options: HookOptions = {}) {
  return useGraphRenderer(
    f.nodes,
    f.edges,
    options.initialFocus,
    options.cognitive ? f.positions : undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    options.onNodeClick,
    options.onNodeHover,
    deps
  );
}

afterEach(() => {
  cleanup();
  probes.instances.length = 0;
  probes.renderInputs.length = 0;
  probes.workers.length = 0;
  vi.unstubAllGlobals();
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe("graph renderer view and lifecycle ownership", () => {
  it("applies controlled filters to initial, rebuilt and updated renderers", () => {
    const f = fixture();
    const { rerender } = renderHook(
      ({ cognitive, crossDomainOnly, reducedMotion }) =>
        useFixtureGraph(f, { ...f.deps, crossDomainOnly, reducedMotion }, { cognitive }),
      { initialProps: { cognitive: false, crossDomainOnly: true, reducedMotion: true } }
    );
    expect(probes.instances[0]!.crossDomainOnly).toBe(true);
    expect(probes.instances[0]!.reducedMotion).toBe(true);
    rerender({ cognitive: true, crossDomainOnly: true, reducedMotion: true });
    expect(probes.instances).toHaveLength(2);
    expect(probes.instances[0]!.destroyed).toBe(true);
    expect(probes.instances[1]!.crossDomainOnly).toBe(true);
    expect(probes.instances[1]!.reducedMotion).toBe(true);
    rerender({ cognitive: true, crossDomainOnly: false, reducedMotion: false });
    expect(probes.instances).toHaveLength(2);
    expect(probes.instances[1]!.crossDomainOnly).toBe(false);
    expect(probes.instances[1]!.reducedMotion).toBe(false);
  });

  it("uses current search, filters, selection and highlight when a worker finishes late", () => {
    vi.stubGlobal(
      "Worker",
      class {
        requestId = 0;
        onmessage: WorkerProbe["onmessage"] = null;
        constructor() {
          probes.workers.push(this);
        }
        postMessage(request: { id: number }) {
          this.requestId = request.id;
        }
        terminate() {}
      }
    );
    const f = fixture();
    f.deps.initialPositions = undefined;
    const latestSearch = new Set(["b"]);
    const latestDomains = new Set(["history"]);
    const latestHighlight = { ...f.deps.highlightState, nodeIds: new Set(["b"]) };
    type View = Pick<
      Deps,
      "searchMatchedIds" | "activeDomains" | "highlightState" | "selectedNodeId"
    >;
    const initialView: View = {
      searchMatchedIds: f.deps.searchMatchedIds,
      activeDomains: f.deps.activeDomains,
      highlightState: f.deps.highlightState,
      selectedNodeId: null,
    };
    const { rerender } = renderHook((view: View) => useFixtureGraph(f, { ...f.deps, ...view }), {
      initialProps: initialView,
    });
    rerender({
      searchMatchedIds: latestSearch,
      activeDomains: latestDomains,
      highlightState: latestHighlight,
      selectedNodeId: "b",
    });
    expect(probes.instances).toHaveLength(0);
    const worker = probes.workers[0]!;
    act(() => {
      worker.onmessage?.(
        new MessageEvent<LayoutResult>("message", {
          data: { type: "result", id: worker.requestId, positions: [...f.positions] },
        })
      );
    });
    expect(probes.renderInputs.at(-1)).toEqual({
      hoveredNodeId: null,
      selectedNodeId: "b",
      activeDomains: latestDomains,
      searchMatchedIds: latestSearch,
    });
    expect(probes.instances[0]!.highlight).toBe(latestHighlight);
  });

  it("delivers interactions to the latest callbacks without rebuilding the renderer", () => {
    const f = fixture();
    const oldClick = vi.fn();
    const oldHover = vi.fn();
    const nextClick = vi.fn();
    const nextHover = vi.fn();
    const { rerender } = renderHook(
      (callbacks: HookOptions) => useFixtureGraph(f, f.deps, callbacks),
      { initialProps: { onNodeClick: oldClick, onNodeHover: oldHover } }
    );
    rerender({ onNodeClick: nextClick, onNodeHover: nextHover });
    expect(probes.instances).toHaveLength(1);
    act(() => {
      probes.instances[0]!.callbacks.onNodeSelect?.({ id: "a" } as RenderNode);
      probes.instances[0]!.callbacks.onNodeHover?.({ id: "b" } as RenderNode);
    });
    expect(nextClick).toHaveBeenCalledWith(f.nodes[0]);
    expect(nextHover).toHaveBeenCalledWith(f.nodes[1]);
    expect(oldClick).not.toHaveBeenCalled();
    expect(oldHover).not.toHaveBeenCalled();
  });

  it("cancels the initial focus animation when the renderer loses ownership", () => {
    const f = fixture();
    const cancelFocus = vi.fn();
    vi.mocked(animateFocus).mockReturnValueOnce(cancelFocus);
    const { unmount } = renderHook(() => useFixtureGraph(f, f.deps, { initialFocus: "a" }));
    expect(animateFocus).toHaveBeenCalledTimes(1);
    unmount();
    expect(cancelFocus).toHaveBeenCalledTimes(1);
  });

  it("replaces tooltip deadlines, hides an active tooltip, and clears deadlines on unmount", () => {
    vi.useFakeTimers();
    const f = fixture();
    const { unmount } = renderHook(() => useFixtureGraph(f));
    const press = (index: number) =>
      act(() => {
        probes.instances[0]!.callbacks.onLongPress?.(
          { id: f.nodes[index]!.id } as RenderNode,
          10,
          20
        );
      });
    press(0);
    act(() => vi.advanceTimersByTime(1000));
    press(1);
    act(() => vi.advanceTimersByTime(2000));
    expect(f.deps.setTooltipNode).toHaveBeenLastCalledWith(f.nodes[1]);
    act(() => vi.advanceTimersByTime(1000));
    expect(f.deps.setTooltipNode).toHaveBeenLastCalledWith(null);
    press(0);
    unmount();
    act(() => vi.advanceTimersByTime(3000));
    expect(f.deps.setTooltipNode).toHaveBeenLastCalledWith(f.nodes[0]);
  });
});
