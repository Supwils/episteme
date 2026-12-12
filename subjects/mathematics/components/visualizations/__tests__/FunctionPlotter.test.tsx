// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import FunctionPlotter from "../FunctionPlotter";

afterEach(cleanup);

function wheel(target: Element, modifiers: { ctrlKey?: boolean; metaKey?: boolean } = {}) {
  const event = new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: -120 });
  // happy-dom's WheelEvent drops the modifier keys from its init, so they are set on the instance.
  Object.defineProperties(event, {
    ctrlKey: { value: modifiers.ctrlKey ?? false },
    metaKey: { value: modifiers.metaKey ?? false },
  });
  fireEvent(target, event);
  return event;
}
const plot = (container: HTMLElement) => container.querySelector("svg")!;

describe("FunctionPlotter wheel", () => {
  it("lets a plain wheel scroll the page and leaves the zoom alone", () => {
    const { container } = render(<FunctionPlotter />);
    const event = wheel(plot(container));
    expect(event.defaultPrevented).toBe(false);
    expect(screen.getByText("1.0×")).toBeTruthy();
  });

  it.each([{ ctrlKey: true }, { metaKey: true }])("zooms on a wheel with %o", (modifier) => {
    const { container } = render(<FunctionPlotter />);
    const event = wheel(plot(container), modifier);
    expect(event.defaultPrevented).toBe(true);
    expect(screen.getByText("1.1×")).toBeTruthy();
  });

  it("tells the reader which modifier zooms", () => {
    render(<FunctionPlotter />);
    expect(screen.getByText(/Ctrl 或 ⌘/)).toBeTruthy();
  });
});

describe("FunctionPlotter keyboard trace", () => {
  it("moves the trace with the arrow keys and announces the value", () => {
    const { container } = render(<FunctionPlotter />);
    const svg = plot(container);
    expect(svg.getAttribute("tabindex")).toBe("0");
    const live = screen.getByRole("status");
    expect(live.textContent).toBe("");

    // sin(x) on [-2π, 2π]: the grid step is 2, so one press moves the trace by 0.2 from the centre.
    fireEvent.keyDown(svg, { key: "ArrowRight" });
    expect(live.textContent).toBe("x = 0.20，f(x) = 0.20");
    fireEvent.keyDown(svg, { key: "ArrowLeft" });
    fireEvent.keyDown(svg, { key: "ArrowLeft" });
    expect(live.textContent).toBe("x = -0.20，f(x) = -0.20");

    fireEvent.click(screen.getByRole("button", { name: "f'(x) 导数" }));
    expect(live.textContent).toBe("x = -0.20，f(x) = -0.20，f′(x) = 0.980");
  });

  it("says so where the function has no value", () => {
    const { container } = render(<FunctionPlotter />);
    fireEvent.change(screen.getByRole("combobox", { name: "选择函数预设" }), {
      target: { value: "4" },
    });
    const svg = plot(container);
    fireEvent.keyDown(svg, { key: "ArrowRight" });
    fireEvent.keyDown(svg, { key: "ArrowLeft" });
    expect(screen.getByRole("status").textContent).toBe("x = 0.00，f(x) 在这一点没有定义");
  });
});

it("moves the origin by the same distance as the pointer", () => {
  const { container } = render(<FunctionPlotter />);
  const svg = plot(container);
  svg.getBoundingClientRect = () => new DOMRect(0, 0, 800, 500);
  svg.setPointerCapture = () => {};
  const origin = () => Number(svg.querySelector("line[stroke-width='1.5']")!.getAttribute("x1"));
  const initial = origin();
  fireEvent.pointerDown(svg, {
    clientX: 200,
    clientY: 200,
    button: 0,
    pointerId: 1,
    isPrimary: true,
    pointerType: "mouse",
  });
  fireEvent.pointerMove(svg, { clientX: 280, clientY: 200, buttons: 1, pointerId: 1 });
  expect(origin() - initial).toBeCloseTo(80);
});

it("does not label the slope near the absolute-value corner as a derivative at zero", () => {
  const { container } = render(<FunctionPlotter />);
  const svg = plot(container);
  svg.getBoundingClientRect = () => new DOMRect(0, 0, 800, 500);
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "5" } });
  fireEvent.click(screen.getByRole("button", { name: "f'(x) 导数" }));
  const zoomIn = screen.getByRole("button", { name: "放大" });
  for (let i = 0; i < 12; i++) fireEvent.click(zoomIn);
  fireEvent.click(svg, { clientX: 403 });
  expect(container.textContent).toContain("f'(0.0025) = 1.000");
});

it("shows and announces the same small coordinates on a zoomed parabola", () => {
  const { container } = render(<FunctionPlotter />);
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } });
  const zoomIn = screen.getByRole("button", { name: "放大" });
  for (let i = 0; i < 12; i++) fireEvent.click(zoomIn);
  fireEvent.keyDown(plot(container), { key: "ArrowRight" });
  expect(container.textContent).toContain("(0.005, 0.000025)");
  expect(screen.getByRole("status").textContent).toBe("x = 0.005，f(x) = 0.000025");
});

it("keeps a small parabola value visible even when the x step needs only two decimals", () => {
  const { container } = render(<FunctionPlotter />);
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } });
  const zoomIn = screen.getByRole("button", { name: "放大" });
  for (let i = 0; i < 3; i++) fireEvent.click(zoomIn);
  fireEvent.keyDown(plot(container), { key: "ArrowRight" });
  expect(container.textContent).toContain("(0.05, 0.0025)");
  expect(screen.getByRole("status").textContent).toBe("x = 0.05，f(x) = 0.0025");
});
