// @vitest-environment happy-dom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { GraphRenderer, type RenderNode } from "../graph-renderer";

const center = { clientX: 100, clientY: 100 };
const node: RenderNode = {
  id: "one",
  x: 100,
  y: 100,
  label: "节点",
  domain: "physics",
  type: "concept",
  radius: 12,
  color: "#fff",
  alpha: 1,
  hovered: false,
  selected: false,
  searchMatched: false,
};
let canvas: HTMLCanvasElement;
let graph: GraphRenderer;
const selected = vi.fn();

beforeEach(() => {
  canvas = document.createElement("canvas");
  vi.spyOn(canvas, "getContext").mockReturnValue({} as CanvasRenderingContext2D);
  vi.stubGlobal("requestAnimationFrame", () => 1);
  vi.stubGlobal("cancelAnimationFrame", () => {});
  graph = new GraphRenderer(canvas, {
    nodeRadius: {},
    domainColors: {},
    edgeColor: "",
    backgroundColor: "",
    labelFont: "",
    labelColor: "",
    highlightColor: "",
  });
  graph.render([{ ...node }], []);
  graph.setCallbacks({ onNodeSelect: selected });
});

afterEach(() => {
  graph.destroy();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  selected.mockClear();
});

function mouse(type: string, button = 0) {
  canvas.dispatchEvent(new MouseEvent(type, { ...center, button }));
}

function touch(type: string, active: number[], changed: number[]) {
  const points = (ids: number[]) =>
    ids.map((identifier) => ({ ...center, clientX: center.clientX + identifier, identifier }));
  canvas.dispatchEvent(
    Object.assign(new Event(type, { cancelable: true }), {
      touches: points(active),
      changedTouches: points(changed),
    })
  );
}

function moveFingers(type: string, xs: number[], changed: number[] = xs) {
  const points = (positions: number[]) =>
    positions.map((clientX, identifier) => ({
      clientX,
      clientY: 100,
      identifier,
    }));
  canvas.dispatchEvent(
    Object.assign(new Event(type, { cancelable: true }), {
      touches: points(xs),
      changedTouches: points(changed),
    })
  );
}

it("keeps the same point under the midpoint of a moving pinch", () => {
  moveFingers("touchstart", [80, 120]);
  moveFingers("touchmove", [80, 160]);
  expect(graph.worldToScreen(100, 100)).toEqual({ x: 120, y: 100 });
});

it("can pan with the remaining finger immediately after a pinch", () => {
  moveFingers("touchstart", [80, 120]);
  moveFingers("touchend", [80], [120]);
  moveFingers("touchmove", [100]);
  expect(graph.worldToScreen(100, 100)).toEqual({ x: 120, y: 100 });
  moveFingers("touchend", [], [100]);
  expect(selected).not.toHaveBeenCalled();
});

it("keeps the camera usable when two touch coordinates briefly coincide", () => {
  moveFingers("touchstart", [100, 100]);
  moveFingers("touchmove", [100, 100]);
  moveFingers("touchmove", [80, 120]);
  expect(graph.worldToScreen(100, 100)).toEqual({ x: 100, y: 100 });
});

it("shows a long-press preview without opening the detail panel on release", () => {
  vi.useFakeTimers();
  const preview = vi.fn();
  graph.setCallbacks({ onLongPress: preview, onNodeSelect: selected });
  touch("touchstart", [1], [1]);
  vi.advanceTimersByTime(800);
  expect(preview.mock.lastCall?.[0]?.id).toBe("one");
  touch("touchend", [], [1]);
  expect(selected).not.toHaveBeenCalled();
});

it("clears the hovered node when the pointer leaves the canvas for a toolbar", () => {
  const hover = vi.fn();
  graph.setCallbacks({ onNodeHover: hover });
  mouse("mousemove");
  expect(hover.mock.lastCall?.[0]?.id).toBe("one");
  mouse("mouseleave");
  expect(hover.mock.lastCall?.[0]).toBeNull();
  expect(canvas.style.cursor).not.toBe("pointer");
});

it("does not zoom on a purely horizontal trackpad scroll", () => {
  const zoom = vi.fn();
  graph.setCallbacks({ onZoom: zoom });
  canvas.dispatchEvent(new WheelEvent("wheel", { ...center, deltaX: 20, deltaY: 0 }));
  expect(zoom).not.toHaveBeenCalled();
});

it("toggles the selected node after React redraws it and can reopen it after a panel close", () => {
  mouse("mousedown");
  mouse("mouseup");
  expect(selected.mock.lastCall?.[0]?.id).toBe("one");
  graph.render([{ ...node, selected: true }], []);
  mouse("mousedown");
  mouse("mouseup");
  expect(selected.mock.lastCall?.[0]).toBeNull();
  graph.render([{ ...node }], []);
  mouse("mousedown");
  mouse("mouseup");
  expect(selected.mock.lastCall?.[0]?.id).toBe("one");
});

it.each(["pinch", "cancel"])("does not turn a %s into a tap", (kind) => {
  touch("touchstart", [1], [1]);
  if (kind === "pinch") {
    touch("touchstart", [1, 2], [2]);
    touch("touchend", [1], [2]);
  }
  touch(kind === "pinch" ? "touchend" : "touchcancel", [], [1]);
  expect(selected).not.toHaveBeenCalled();
  touch("touchstart", [1], [1]);
  touch("touchend", [], [1]);
  expect(selected.mock.lastCall?.[0]?.id).toBe("one");
});

it("keeps a secondary mouse button from selecting a node", () => {
  mouse("mousedown", 2);
  mouse("mouseup", 2);
  expect(selected).not.toHaveBeenCalled();
});

it("does not select after dragging away from a node and returning to it", () => {
  mouse("mousedown");
  canvas.dispatchEvent(new MouseEvent("mousemove", { clientX: 140, clientY: 100 }));
  mouse("mousemove");
  mouse("mouseup");
  expect(selected).not.toHaveBeenCalled();
});
