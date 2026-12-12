// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { detectWebGLSupport } from "./webgl-support";

afterEach(() => vi.restoreAllMocks());

it("uses the SVG fallback when only WebGL 1 is available", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation((kind: string) =>
    kind === "webgl" ? ({ isContextLost: () => false } as WebGLRenderingContext) : null
  );
  expect(detectWebGLSupport()).toBe(false);
});
