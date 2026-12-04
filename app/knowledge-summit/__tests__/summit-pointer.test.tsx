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

async function openScene() {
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
  vi.stubGlobal("requestAnimationFrame", () => 1);
  vi.stubGlobal("cancelAnimationFrame", () => {});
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
