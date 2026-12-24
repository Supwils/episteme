// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { animateEntrance, animateFocus, animateNodePositions } from "@/lib/graph-engine";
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
  ForceLayout: class {
    runToStability() {}
    getPositions() {
      return new Map([
        ["a", { x: 0, y: 0 }],
        ["b", { x: 100, y: 100 }],
      ]);
    }
  },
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
    setConfig() {}
    setTransform() {}
    render() {}
    destroy() {
      this.destroyed = true;
    }
  },
  animateEntrance: vi.fn(() => () => {}),
  animateFocus: vi.fn(() => () => {}),
  animateNodePositions: vi.fn(() => () => {}),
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
    setLayoutPositions: vi.fn(),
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
  positionOverride?: ReturnType<typeof fixture>["positions"];
  initialFocus?: string;
  onNodeClick?: (node: GraphNode) => void;
  onNodeHover?: (node: GraphNode | null) => void;
};
function useFixtureGraph(f: ReturnType<typeof fixture>, deps = f.deps, options: HookOptions = {}) {
  return useGraphRenderer(
    f.nodes,
    f.edges,
    options.initialFocus,
    options.positionOverride ?? (options.cognitive ? f.positions : undefined),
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
    expect(f.deps.setLayoutPositions).toHaveBeenCalledWith(f.positions);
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

  it("clears a long-press tooltip when switching to a different renderer", () => {
    vi.useFakeTimers();
    const f = fixture();
    const { rerender } = renderHook(
      (cognitive: boolean) => useFixtureGraph(f, f.deps, { cognitive }),
      { initialProps: false }
    );
    act(() => probes.instances[0]!.callbacks.onLongPress?.({ id: "a" } as RenderNode, 10, 20));
    expect(f.deps.setTooltipNode).toHaveBeenLastCalledWith(f.nodes[0]);

    rerender(true);

    expect(f.deps.setTooltipNode).toHaveBeenLastCalledWith(null);
  });

  it("paints the latest filters during and after a position transition", () => {
    const f = fixture();
    const nextPositions = new Map(f.positions);
    const latestDomains = new Set(["history"]);
    const { rerender } = renderHook(
      ({ activeDomains, positionOverride }) =>
        useFixtureGraph(
          f,
          { ...f.deps, activeDomains, reducedMotion: false },
          { positionOverride }
        ),
      { initialProps: { activeDomains: f.deps.activeDomains, positionOverride: f.positions } }
    );
    rerender({ activeDomains: f.deps.activeDomains, positionOverride: nextPositions });
    const animation = vi.mocked(animateNodePositions).mock.calls.at(-1)!;
    rerender({ activeDomains: latestDomains, positionOverride: nextPositions });

    act(() => animation[3](nextPositions));
    expect(probes.renderInputs.at(-1)?.activeDomains).toBe(latestDomains);
    act(() => animation[4]?.());
    expect(probes.renderInputs.at(-1)?.activeDomains).toBe(latestDomains);
  });

  it("settles to the announced layout if a filter cancels the rotation", () => {
    const f = fixture();
    const target = new Map([
      ["a", { x: 60, y: 30 }],
      ["b", { x: 200, y: 140 }],
    ]);
    const partial = new Map([
      ["a", { x: 30, y: 15 }],
      ["b", { x: 150, y: 120 }],
    ]);
    const { rerender } = renderHook(
      (positions: typeof target) =>
        useFixtureGraph(f, { ...f.deps, reducedMotion: false }, { positionOverride: positions }),
      { initialProps: f.positions }
    );
    rerender(target);
    const animation = vi.mocked(animateNodePositions).mock.calls.at(-1)!;
    act(() => animation[3](partial));
    expect(f.deps.positionsRef.current).toBe(partial);

    act(() => f.deps.cancelAnimRef.current?.());

    expect(f.deps.positionsRef.current).toBe(target);
  });

  it("settles to the completed layout if a filter cancels the staged entrance", () => {
    const f = fixture();
    renderHook(() => useFixtureGraph(f, { ...f.deps, reducedMotion: false }));
    const animation = vi.mocked(animateEntrance).mock.calls.at(-1)!;
    const partial = new Map([
      ["a", { x: 0, y: 0 }],
      ["b", { x: 20, y: 20 }],
    ]);
    act(() =>
      animation[4](
        partial,
        new Map([
          ["a", 0],
          ["b", 0.2],
        ])
      )
    );
    expect(f.deps.positionsRef.current).toBe(partial);

    act(() => f.deps.cancelAnimRef.current?.());

    expect(f.deps.positionsRef.current).toEqual(f.positions);
  });
});

it("keeps React zoom consistent with the canvas on a short mobile viewport", () => {
  const f = fixture();
  Object.defineProperties(f.deps.containerRef.current!, {
    clientWidth: { value: 390 },
    clientHeight: { value: 180 },
  });
  renderHook(() => useFixtureGraph(f));
  expect(f.deps.setZoom).toHaveBeenLastCalledWith(0.05);
});

it("lets a real pan interrupt the initial camera animation", () => {
  const f = fixture();
  const cancel = vi.fn();
  vi.mocked(animateFocus).mockReturnValueOnce(cancel);
  renderHook(() => useFixtureGraph(f, f.deps, { initialFocus: "a" }));
  act(() => probes.instances[0]!.callbacks.onPan?.(10, 20));
  expect(cancel).toHaveBeenCalledOnce();
});

it("clears the previous spread when selecting an isolated node", () => {
  const f = fixture();
  f.deps.spreadOffsetsRef.current.set("b", { x: 30, y: 20 });
  renderHook(() => useFixtureGraph(f, { ...f.deps, selectedNodeId: "a" }));
  expect(f.deps.spreadOffsetsRef.current.size).toBe(0);
});

it("does not replay the neighbor animation when only the pointer moves", () => {
  const f = fixture();
  f.edges.push({ source: "a", target: "b", type: "cross-reference" });
  const { rerender } = renderHook(
    ({ selectedNodeId, hoveredNodeId }: Pick<Deps, "selectedNodeId" | "hoveredNodeId">) =>
      useFixtureGraph(f, { ...f.deps, selectedNodeId, hoveredNodeId }),
    {
      initialProps: { selectedNodeId: null, hoveredNodeId: null } as Pick<
        Deps,
        "selectedNodeId" | "hoveredNodeId"
      >,
    }
  );
  rerender({ selectedNodeId: "a", hoveredNodeId: "b" });
  const before = vi.mocked(animateNodePositions).mock.calls.length;
  expect(before).toBe(1);
  rerender({ selectedNodeId: "a", hoveredNodeId: null });
  expect(vi.mocked(animateNodePositions).mock.calls.length).toBe(before);
});

it("cannot restore a retired spatial layout when a later filter cancels animations", () => {
  const f = fixture();
  const rotated = new Map([
    ["a", { x: 60, y: 30 }],
    ["b", { x: 200, y: 140 }],
  ]);
  const { rerender } = renderHook(
    (options: HookOptions) =>
      useFixtureGraph(f, { ...f.deps, reducedMotion: !options.positionOverride }, options),
    { initialProps: { positionOverride: f.positions } as HookOptions }
  );
  rerender({ positionOverride: rotated });
  rerender({});
  act(() => f.deps.cancelAnimRef.current?.());
  expect(f.deps.positionsRef.current).toEqual(f.positions);
});

it("retires a silent worker, finishes the layout once and ignores late messages", async () => {
  vi.useFakeTimers();
  const terminate = vi.fn();
  let late!: () => void;
  const f = fixture();
  f.deps.initialPositions = undefined;
  vi.stubGlobal(
    "Worker",
    class {
      terminate = terminate;
      onmessage!: WorkerProbe["onmessage"];
      postMessage({ id }: { id: number }) {
        const handle = this.onmessage;
        late = () =>
          handle?.(
            new MessageEvent<LayoutResult>("message", {
              data: { type: "result", id, positions: [...f.positions] },
            })
          );
      }
    }
  );
  renderHook(() => useFixtureGraph(f));
  await act(async () => vi.advanceTimersByTimeAsync(30_000));
  expect(terminate).toHaveBeenCalledOnce();
  expect(f.deps.setIsLoading).toHaveBeenLastCalledWith(false);
  act(late);
  expect(probes.instances).toHaveLength(1);
});
