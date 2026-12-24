// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import type { GraphRenderer, RenderNode } from "@/lib/graph-engine";
import { useHistoryGraphState, type HistoryGraphProps } from "./useHistoryGraphState";
import { useHistoryGraphRenderer } from "./useHistoryGraphRenderer";
import { useHistoryGraphInteractions } from "./useHistoryGraphInteractions";

type Callbacks = Parameters<GraphRenderer["setCallbacks"]>[0];
let callbacks: Callbacks = {};
const transform = vi.fn();
const stopEntrance = vi.fn();
const stopFocus = vi.fn();
const positions = new Map([["event", { x: 50, y: 80 }]]);
vi.mock("@/lib/graph-engine", () => ({
  ForceLayout: class {
    runToStability() {}
    getPositions() {
      return positions;
    }
  },
  GraphRenderer: class {
    setTransform = transform;
    setCallbacks(value: Callbacks) {
      callbacks = value;
    }
    worldToScreen(x: number, y: number) {
      return { x, y };
    }
    render() {}
    setHighlight() {}
    destroy() {}
  },
  animateEntrance: () => stopEntrance,
  animateFocus: () => stopFocus,
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  vi.useRealTimers();
});

const props: HistoryGraphProps = {
  nodes: [{ id: "event", type: "event", label: "Event", slug: "event", tags: [], description: "" }],
  edges: [],
  filterOptions: { eras: [], regions: [], categories: [] },
};
function setup() {
  const canvas = document.createElement("canvas");
  canvas.getBoundingClientRect = () => new DOMRect(20, 30, 500, 300);
  const container = document.createElement("div");
  Object.defineProperties(container, { clientWidth: { value: 500 }, clientHeight: { value: 300 } });
  return renderHook(() => {
    const state = useHistoryGraphState(props);
    state.canvasRef.current = canvas;
    state.containerRef.current = container;
    const actions = useHistoryGraphInteractions(state);
    useHistoryGraphRenderer(state, true, actions.handleFitToScreen);
    return { state, actions };
  });
}
const renderNode: RenderNode = {
  id: "event",
  x: 50,
  y: 80,
  label: "Event",
  domain: "history",
  type: "event",
  color: "gold",
  radius: 10,
  alpha: 1,
  hovered: false,
  selected: false,
  searchMatched: false,
};

it("anchors a hovered label to the displayed node", () => {
  const { result } = setup();
  act(() => callbacks.onNodeHover!(renderNode));
  expect(result.current.state.tooltipPos).toEqual({ x: 70, y: 110 });
});
it.each(["detail", "double tap"])("keeps a node centered after %s and a zoom", (method) => {
  const { result } = setup();
  act(() => {
    if (method === "detail") result.current.actions.handleDetailNodeClick("event");
    else callbacks.onDoubleTap!(renderNode);
  });
  act(() => result.current.actions.handleZoomIn());
  const [scale, x, y] = transform.mock.lastCall!;
  expect(50 * scale + x).toBeCloseTo(250);
  expect(80 * scale + y).toBeCloseTo(150);
});
it("restores the current viewport when a filter rebuilds the canvas", () => {
  const { result } = setup();
  act(() => callbacks.onZoom!(2, 30, 50));
  transform.mockClear();
  act(() => result.current.state.setActiveTypeFilter("event"));
  expect(transform).toHaveBeenCalledWith(2, 30, 50);
});
it("cancels the old entrance and preview timeout when leaving", () => {
  vi.useFakeTimers();
  const { unmount } = setup();
  act(() => callbacks.onLongPress!(renderNode, 20, 30));
  unmount();
  expect(stopEntrance).toHaveBeenCalled();
  expect(vi.getTimerCount()).toBe(0);
});

it("lets a direct selection take over a search focus animation", () => {
  const { result } = setup();
  act(() => result.current.actions.handleSearchSelect("event"));
  act(() => callbacks.onNodeSelect!(null));
  expect(stopFocus).toHaveBeenCalledTimes(1);
});
