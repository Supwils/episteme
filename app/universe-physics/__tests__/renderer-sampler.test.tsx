// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { RendererSampler } from "../universe/_shell/RendererSampler";

const frame = vi.hoisted(() => ({ callback: (_state: unknown) => {} }));
vi.mock("@react-three/fiber", () => ({
  useFrame: (callback: typeof frame.callback) => {
    frame.callback = callback;
  },
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const renderer = {
  gl: {
    getPixelRatio: () => 1,
    info: { memory: { geometries: 7, textures: 3 } },
  },
};

it("exposes resources after a completed frame without waiting for an FPS sampling window", () => {
  const now = vi.spyOn(performance, "now").mockReturnValue(0);
  const onSample = vi.fn();
  render(<RendererSampler onSample={onSample} />);
  frame.callback(renderer);
  expect(onSample).not.toHaveBeenCalled();
  now.mockReturnValue(1000);
  frame.callback(renderer);
  expect(onSample).toHaveBeenCalledWith({ pixelRatio: 1, geometries: 7, textures: 3 });
});

it("reports the measured slow frame rate within an elapsed time window instead of requiring 90 frames", () => {
  const now = vi.spyOn(performance, "now").mockReturnValue(0);
  const onSample = vi.fn();
  render(<RendererSampler onSample={onSample} />);
  frame.callback(renderer);
  now.mockReturnValue(1000);
  frame.callback(renderer);
  now.mockReturnValue(2000);
  frame.callback(renderer);
  expect(onSample).toHaveBeenLastCalledWith({ fps: 1, pixelRatio: 1, geometries: 7, textures: 3 });
  const count = onSample.mock.calls.length;
  now.mockReturnValue(3000);
  frame.callback(renderer);
  expect(onSample).toHaveBeenCalledTimes(count);
});
