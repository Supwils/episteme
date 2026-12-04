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
