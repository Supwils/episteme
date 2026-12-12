// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { SUMMIT_GRID, SUMMIT_SPAN } from "@/lib/summit-layout";
import { mountSummitScene } from "../summit-scene";

const renderer = vi.hoisted(() => ({
  setDrawingBufferSize: vi.fn(),
  getPixelRatio: vi.fn(() => 1),
  setClearColor: vi.fn(),
  render: vi.fn(),
  dispose: vi.fn(),
  forceContextLoss: vi.fn(),
}));

vi.mock("three", async (importOriginal) => ({
  ...(await importOriginal<typeof import("three")>()),
  WebGLRenderer: vi.fn(() => renderer),
}));

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

function mountFixture() {
  vi.stubGlobal("requestAnimationFrame", () => 1);
  vi.stubGlobal("cancelAnimationFrame", () => {});
  vi.stubGlobal("devicePixelRatio", 1);
  const canvas = document.createElement("canvas");
  const width = vi.fn(() => 320);
  const height = vi.fn(() => 320);
  Object.defineProperties(canvas, { clientWidth: { get: width }, clientHeight: { get: height } });
  const scene = mountSummitScene(
    canvas,
    document.createElement("div"),
    {
      v: 1,
      grid: SUMMIT_GRID,
      span: SUMMIT_SPAN,
      scale: 1,
      height: Array<number>(SUMMIT_GRID ** 2).fill(0),
      nodes: [0, 0, 0, 1, 0, 0],
      beacons: [],
    },
    () => "节点",
    true,
    vi.fn(),
    vi.fn()
  );
  return { canvas, width, height, scene };
}

it("reuses the drawing buffer and reads the viewport once per frame", () => {
  const { width, height, scene } = mountFixture();
  try {
    expect(scene).toBeTruthy();
    scene!.setLens("level");
    scene!.setSelected(0, []);
    expect(renderer.setDrawingBufferSize.mock.calls).toEqual([[320, 320, 1]]);
    expect(width).toHaveBeenCalledTimes(2);
    expect(height).toHaveBeenCalledTimes(2);
    width.mockReturnValue(390);
    height.mockReturnValue(390);
    scene!.setSelected(null, []);
    expect(renderer.setDrawingBufferSize).toHaveBeenLastCalledWith(390, 390, 1);
  } finally {
    scene?.dispose();
  }
});

it("repaints a restored context and releases the listener on disposal", () => {
  const { canvas, scene } = mountFixture();
  expect(scene).toBeTruthy();
  try {
    canvas.dispatchEvent(new Event("webglcontextrestored"));
    expect(renderer.render).toHaveBeenCalledOnce();
  } finally {
    scene?.dispose();
  }
  canvas.dispatchEvent(new Event("webglcontextrestored"));
  expect(renderer.render).toHaveBeenCalledOnce();
});
