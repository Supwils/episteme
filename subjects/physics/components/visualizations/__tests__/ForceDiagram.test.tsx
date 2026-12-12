// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ForceDiagram } from "../ForceDiagram";

let reducedMotion = false;
vi.mock("@/lib/use-prefers-reduced-motion", () => ({
  usePrefersReducedMotion: () => reducedMotion,
}));

afterEach(() => {
  cleanup();
  reducedMotion = false;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function adjust(name: string, value: number) {
  fireEvent.change(screen.getByRole("slider", { name }), { target: { value: String(value) } });
}

function coordinate(element: Element, attribute: string) {
  return Number(element.getAttribute(attribute));
}

function mockFrames() {
  const frames = new Map<number, FrameRequestCallback>();
  let nextFrame = 0;
  let now = 0;
  vi.spyOn(performance, "now").mockImplementation(() => now);
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    frames.set(++nextFrame, callback);
    return nextFrame;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => frames.delete(id));
  return {
    frames,
    advance(count: number) {
      act(() => {
        for (let i = 0; i < count; i++) {
          now += 1000 / 60;
          const pending = [...frames.values()];
          frames.clear();
          pending.forEach((frame) => frame(now));
        }
      });
    },
  };
}

function expectArrowsInFrame(svg: SVGSVGElement) {
  const [, , width = 0, height = 0] = svg.getAttribute("viewBox")!.split(" ").map(Number);
  for (const label of svg.querySelectorAll("g:has(polygon) text")) {
    expect(coordinate(label, "x")).toBeGreaterThanOrEqual(24);
    expect(coordinate(label, "x")).toBeLessThanOrEqual(width - 24);
    expect(coordinate(label, "y")).toBeGreaterThanOrEqual(10);
    expect(coordinate(label, "y")).toBeLessThanOrEqual(height - 10);
  }
}

describe("ForceDiagram", () => {
  it("aligns the incline, block and net force on a common tangent", () => {
    const { container } = render(<ForceDiagram />);
    const surface = container.querySelector('line[stroke="#4b5563"]')!;
    const netShaft = screen.getByText("Fnet").parentElement!.querySelector("line")!;
    const slope = (line: Element) =>
      (coordinate(line, "y2") - coordinate(line, "y1")) /
      (coordinate(line, "x2") - coordinate(line, "x1"));
    expect(slope(surface)).toBeCloseTo(Math.tan(Math.PI / 6), 6);
    expect(slope(netShaft)).toBeCloseTo(slope(surface), 6);

    const block = container.querySelector('g[transform^="rotate"] rect')!;
    const halfSide = coordinate(block, "height") / 2;
    const centerX = coordinate(block, "x") + halfSide;
    const centerY = coordinate(block, "y") + halfSide;
    const surfaceY =
      coordinate(surface, "y1") + (centerX - coordinate(surface, "x1")) * slope(surface);
    expect((surfaceY - centerY) * Math.cos(Math.PI / 6)).toBeCloseTo(halfSide, 6);
  });

  it.each([
    ["斜面上的木块", "Ff", 60],
    ["滑轮系统", "T", 200],
    ["自由落体", null, 0],
    ["弹簧系统", "Fs", 200],
  ] as const)("keeps force labels inside the %s diagram", (scenario, otherForce, maximum) => {
    const { container } = render(<ForceDiagram />);
    fireEvent.click(screen.getByRole("button", { name: scenario }));
    const svg = container.querySelector("svg")!;

    adjust("Fg", 200);
    expectArrowsInFrame(svg);
    if (otherForce) {
      adjust(otherForce, maximum);
      expectArrowsInFrame(svg);
      adjust("Fg", 10);
      expectArrowsInFrame(svg);
    }
  });

  it("responds to a force change during motion and keeps labels in frame after drifting", () => {
    const clock = mockFrames();
    const { container } = render(<ForceDiagram />);
    fireEvent.click(screen.getByRole("button", { name: "弹簧系统" }));
    const svg = container.querySelector("svg")!;
    const gravityShaft = screen
      .getByText("Fg", { selector: "text" })
      .parentElement!.querySelector("line")!;
    const originalY = coordinate(gravityShaft, "y1");
    fireEvent.click(screen.getByRole("button", { name: "运行动画" }));
    clock.advance(10);
    expect(coordinate(gravityShaft, "y1")).toBe(originalY);

    adjust("Fg", 200);
    adjust("Fs", 0);
    clock.advance(180);
    expect(coordinate(gravityShaft, "y1")).toBeGreaterThan(originalY);
    expectArrowsInFrame(svg);

    fireEvent.click(screen.getByRole("button", { name: "停止动画" }));
    expect(clock.frames.size).toBe(0);
  });

  it("keeps the spring fixed at the top while its lower end follows the block", () => {
    const clock = mockFrames();
    const { container } = render(<ForceDiagram />);
    fireEvent.click(screen.getByRole("button", { name: "弹簧系统" }));
    adjust("Fs", 0);
    expect(screen.queryByText("Fs", { selector: "text" })).toBeNull();

    const spring = container.querySelector('path[stroke="#8b5cf6"]')!;
    const atRest = spring.getAttribute("d")!;
    fireEvent.click(screen.getByRole("button", { name: "运行动画" }));
    clock.advance(40);
    const inMotion = spring.getAttribute("d")!;
    expect(inMotion).not.toBe(atRest);
    expect(inMotion.split(" Q ")[0]).toBe(atRest.split(" Q ")[0]);
  });

  it("shows a single gravity arrow when it already represents the full force", () => {
    render(<ForceDiagram />);
    fireEvent.click(screen.getByRole("button", { name: "自由落体" }));
    expect(screen.getByText("Fg", { selector: "text" })).toBeTruthy();
    expect(screen.queryByText("Fnet", { selector: "text" })).toBeNull();
    expect(screen.getByText("合力 |F|").parentElement?.textContent).toContain("98.00 N");
  });

  it("reads free-fall acceleration as g at any weight", () => {
    render(<ForceDiagram />);
    fireEvent.click(screen.getByRole("button", { name: "自由落体" }));
    const acceleration = () => screen.getByText("加速度 a").parentElement?.textContent;
    expect(acceleration()).toContain("9.80 m/s²");
    adjust("Fg", 200);
    expect(acceleration()).toContain("9.80 m/s²");
    expect(screen.getByText("质量 m").parentElement?.textContent).toContain("20.41 kg");
    expect(screen.queryByRole("slider", { name: "m" })).toBeNull();
  });

  it("never lets friction push the resting block up the incline", () => {
    render(<ForceDiagram />);
    const friction = screen.getByRole<HTMLInputElement>("slider", { name: "Ff" });
    const netForce = () => screen.getByText("合力 |F|").parentElement?.textContent;

    adjust("Fg", 10);
    expect(Number(friction.value)).toBeCloseTo(5, 6);
    expect(netForce()).toContain("0.00 N");

    adjust("Fg", 100);
    adjust("Ff", 60);
    expect(Number(friction.value)).toBeCloseTo(50, 6);
    expect(netForce()).toContain("0.00 N");
  });

  it("keeps the force controls available without motion when requested", () => {
    const clock = mockFrames();
    reducedMotion = true;
    render(<ForceDiagram />);
    const start = screen.getByRole<HTMLButtonElement>("button", { name: "运行动画" });
    expect(start.disabled).toBe(true);
    fireEvent.click(start);
    expect(clock.frames.size).toBe(0);
    adjust("Fg", 150);
    expect(screen.getByText("150.0 N", { selector: "text" })).toBeTruthy();
  });
});

it("allows the initial friction and tension values to be selected again", () => {
  render(<ForceDiagram />);
  for (const [scenario, label] of [
    ["斜面上的木块", "Ff"],
    ["滑轮系统", "T"],
  ] as const) {
    fireEvent.click(screen.getByRole("button", { name: scenario }));
    const input = screen.getByRole<HTMLInputElement>("slider", { name: label });
    expect(Number(input.value) / Number(input.step)).toBeCloseTo(
      Math.round(Number(input.value) / Number(input.step))
    );
  }
});

it("exposes the actual friction limit to keyboard and touch controls", () => {
  render(<ForceDiagram />);
  adjust("Fg", 99);
  const friction = screen.getByRole<HTMLInputElement>("slider", { name: "Ff" });
  expect(friction.max).toBe("49.5");
  adjust("Ff", Number(friction.max));
  expect(screen.getByText("合力 |F|").parentElement?.textContent).toContain("0.00 N");
});

it("draws the short friction and resultant arrows over the opaque block", () => {
  const { container } = render(<ForceDiagram />);
  const block = container.querySelector('g[transform^="rotate"] rect')!;
  for (const label of ["Ff", "Fnet"]) {
    const tip = screen
      .getByText(label, { selector: "text" })
      .parentElement!.querySelector("polygon")!;
    expect(block.compareDocumentPosition(tip) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  }
});
