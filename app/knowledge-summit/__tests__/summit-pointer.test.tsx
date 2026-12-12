// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { Camera, Scene } from "three";
import { afterEach, expect, it, vi } from "vitest";
import { SUMMIT_LOOK_AT } from "@/lib/summit-camera";
import { SUMMIT_GRID, SUMMIT_SPAN } from "@/lib/summit-layout";
import { SummitStage } from "../SummitStage";

const draw = vi.hoisted(() => vi.fn((_scene: Scene, camera: Camera) => camera.updateMatrixWorld()));

vi.mock("three", async (importOriginal) => ({
  ...(await importOriginal<typeof import("three")>()),
  WebGLRenderer: vi.fn(() => ({
    setDrawingBufferSize() {},
    getPixelRatio: () => 1,
    setClearColor() {},
    render: draw,
    dispose() {},
    forceContextLoss() {},
  })),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function openScene(
  schedule: (callback: FrameRequestCallback) => number = () => 1,
  cancel: (id: number) => void = () => {}
) {
  const scale = 100;
  const layout = {
    v: 1,
    revision: "test",
    grid: SUMMIT_GRID,
    span: SUMMIT_SPAN,
    scale,
    height: Array<number>(SUMMIT_GRID ** 2).fill(0),
    nodes: [SUMMIT_LOOK_AT.x * scale, SUMMIT_LOOK_AT.y * scale, SUMMIT_LOOK_AT.z * scale, 1, 0, 0],
    beacons: [],
  };
  const cards = { v: 1, revision: "test", l: ["山顶节点"], u: [""], p: [""], n: [""], d: {} };
  vi.stubGlobal("fetch", (path: string) =>
    Promise.resolve(Response.json(path.includes("layout") ? layout : cards))
  );
  vi.stubGlobal("requestAnimationFrame", schedule);
  vi.stubGlobal("cancelAnimationFrame", cancel);
  render(<SummitStage revision="test">平面目录</SummitStage>);
  const canvas = screen.getByRole<HTMLCanvasElement>("img");
  Object.defineProperties(canvas, {
    clientWidth: { value: 320 },
    clientHeight: { value: 320 },
    setPointerCapture: { value: vi.fn() },
  });
  const start = screen.queryByRole("button", { name: "看立体" });
  if (start) fireEvent.click(start);
  await screen.findByRole("button", { name: "看平面" });
  return canvas;
}

const center = { pointerId: 1, pointerType: "touch", clientX: 160, clientY: 160 };

it("reopens the highlighted node after closing its panel", async () => {
  const canvas = await openScene();
  const initialHistory = history.length;
  function tap() {
    fireEvent.pointerDown(canvas, center);
    fireEvent.pointerUp(canvas, center);
  }
  tap();
  const firstPanel = screen.getByRole("dialog", { name: "山顶节点" });
  tap();
  expect(screen.getByRole("dialog")).toBe(firstPanel);
  fireEvent.click(screen.getByRole("button", { name: "关闭" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  tap();
  expect(screen.getByRole("dialog", { name: "山顶节点" })).toBeTruthy();
  expect(history.length).toBe(initialHistory);
});

it.each(["pointercancel", "lostpointercapture"])("stops a gesture on %s", async (event) => {
  const canvas = await openScene();
  fireEvent.pointerDown(canvas, center);
  fireEvent(canvas, new PointerEvent(event, center));
  const frames = draw.mock.calls.length;
  fireEvent.pointerMove(canvas, { ...center, clientX: 166, buttons: 0 });
  expect(draw.mock.calls.length).toBe(frames);
  fireEvent.pointerUp(canvas, center);
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.pointerDown(canvas, center);
  fireEvent.pointerUp(canvas, center);
  expect(screen.getByRole("dialog", { name: "山顶节点" })).toBeTruthy();
});

it("ignores a secondary mouse button so hovering afterwards does not rotate the scene", async () => {
  const canvas = await openScene();
  const mouse = { ...center, pointerType: "mouse" };
  fireEvent.pointerDown(canvas, { ...mouse, button: 2, buttons: 2 });
  const frames = draw.mock.calls.length;
  fireEvent.pointerMove(canvas, { ...mouse, clientX: 190, buttons: 0 });
  expect(draw.mock.calls.length).toBe(frames);

  fireEvent.pointerDown(canvas, { ...mouse, button: 0, buttons: 1 });
  fireEvent.pointerUp(canvas, { ...mouse, button: 0 });
  expect(screen.getByRole("dialog", { name: "山顶节点" })).toBeTruthy();
});

it("stops requesting frames after a reader interrupts the intro", async () => {
  const frames: FrameRequestCallback[] = [];
  const canvas = await openScene((callback) => frames.push(callback));
  fireEvent.pointerDown(canvas, center);
  fireEvent.pointerCancel(canvas, center);
  const start = performance.now();
  for (let i = 0; i < 40 && frames.length; i++) frames.shift()!(start + 16 * i);
  expect(frames).toHaveLength(0);
});

it("clears a node label when the pointer leaves the scene", async () => {
  const canvas = await openScene();
  const hover = document.querySelector<HTMLElement>(".summit-hover")!;
  fireEvent.pointerMove(canvas, { ...center, pointerType: "mouse" });
  expect(hover.hidden).toBe(false);
  fireEvent.pointerLeave(canvas, { ...center, pointerType: "mouse" });
  expect(hover.hidden).toBe(true);
});

it("keeps a round-trip drag from selecting the node at the release point", async () => {
  const canvas = await openScene();
  fireEvent.pointerDown(canvas, center);
  fireEvent.pointerMove(canvas, { ...center, clientX: 200 });
  fireEvent.pointerMove(canvas, center);
  fireEvent.pointerUp(canvas, center);
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("keeps a single scheduled frame across tab visibility changes and releases it on close", async () => {
  const pending = new Set<number>();
  let id = 0;
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  await openScene(
    () => {
      pending.add(++id);
      return id;
    },
    (frame) => pending.delete(frame)
  );
  expect(pending.size).toBe(1);
  hidden.mockReturnValue(true);
  document.dispatchEvent(new Event("visibilitychange"));
  expect(pending.size).toBe(0);
  hidden.mockReturnValue(false);
  document.dispatchEvent(new Event("visibilitychange"));
  expect(pending.size).toBe(1);
  fireEvent.click(screen.getByRole("button", { name: "看平面" }));
  expect(pending.size).toBe(0);
});
