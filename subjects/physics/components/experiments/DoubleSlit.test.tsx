// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DoubleSlit } from "./DoubleSlit";
import { drawDoubleSlit } from "./double-slit-canvas";

let reducedMotion = true;
vi.mock("./use-experiment-reduced-motion", () => ({
  useExperimentReducedMotion: () => reducedMotion,
}));
vi.mock("./double-slit-canvas", () => ({ drawDoubleSlit: vi.fn() }));

afterEach(() => {
  cleanup();
  reducedMotion = true;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function mockCanvas() {
  const context = { scale() {} } as unknown as CanvasRenderingContext2D;
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context);
  return context;
}

it("clears previous hits and uses the reported visibility when the reader adjusts path records", () => {
  const context = mockCanvas();
  render(<DoubleSlit />);
  const emit = screen.getByRole("button", { name: "发射粒子" });
  fireEvent.click(emit);
  expect(screen.getByText("已检测 1 个粒子")).toBeTruthy();
  const slider = screen.getByRole("slider", { name: "路径可区分度 D" });
  fireEvent.change(slider, { target: { value: "60" } });
  expect(slider.getAttribute("aria-valuetext")).toBe("60%");
  expect(screen.getByText("条纹可见度 V").parentElement?.textContent).toContain("80%");
  expect(screen.getByText("最佳路径猜对率").parentElement?.textContent).toContain("80%");
  expect(screen.getByRole("img", { name: /条纹可见度 80%/ })).toBeTruthy();
  expect(screen.getByText("已检测 0 个粒子")).toBeTruthy();
  expect(drawDoubleSlit).toHaveBeenLastCalledWith(
    context,
    expect.any(Number),
    expect.any(Number),
    0.6,
    []
  );
  fireEvent.click(emit);
  expect(screen.getByText("已检测 1 个粒子")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "标记路径" }));
  expect(screen.getByRole("img", { name: /条纹可见度 0%/ })).toBeTruthy();
  expect(screen.getByText("已检测 0 个粒子")).toBeTruthy();
});

it("stops continuous emission immediately when the reader changes the setting", () => {
  reducedMotion = false;
  mockCanvas();
  const cancel = vi.fn();
  vi.stubGlobal("requestAnimationFrame", () => 1);
  vi.stubGlobal("cancelAnimationFrame", cancel);
  render(<DoubleSlit />);
  fireEvent.click(screen.getByRole("button", { name: "发射粒子" }));
  expect(screen.getByRole("button", { name: "暂停" })).toBeTruthy();
  fireEvent.change(screen.getByRole("slider", { name: "路径可区分度 D" }), {
    target: { value: "60" },
  });
  expect(cancel).toHaveBeenCalledWith(1);
  expect(screen.getByRole("button", { name: "发射粒子" })).toBeTruthy();
});
