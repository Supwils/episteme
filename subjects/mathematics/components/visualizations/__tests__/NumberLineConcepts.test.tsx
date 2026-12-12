// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import NumberLineConcepts from "../NumberLineConcepts";

afterEach(cleanup);

const INTERVAL = "#e5c07b";
const endpoints = (container: HTMLElement) => [
  ...container.querySelectorAll(`circle[stroke="${INTERVAL}"]`),
];
const band = (container: HTMLElement) => container.querySelector(`rect[stroke="${INTERVAL}"]`)!;
const slider = (name: RegExp) => screen.getByRole<HTMLInputElement>("slider", { name });

function openInterval() {
  const view = render(<NumberLineConcepts />);
  fireEvent.click(screen.getByRole("button", { name: "区间" }));
  return view;
}

describe("NumberLineConcepts interval", () => {
  it("draws both endpoints open to match the strict inequality", () => {
    const { container } = openInterval();
    expect(screen.getByText("-3 < x < 5")).toBeTruthy();
    const drawn = endpoints(container);
    expect(drawn).toHaveLength(2);
    for (const endpoint of drawn) expect(endpoint.getAttribute("fill")).toBe("none");
  });

  it("carries the upper bound along when the lower bound passes it", () => {
    const { container } = openInterval();
    fireEvent.change(slider(/下界/), { target: { value: "8" } });
    expect(slider(/上界/).value).toBe("8");
    expect(screen.queryByText("8 < x < 5")).toBeNull();
    expect(Number(band(container).getAttribute("width"))).toBeGreaterThanOrEqual(0);
  });

  it("carries the lower bound along when the upper bound passes it", () => {
    const { container } = openInterval();
    fireEvent.change(slider(/上界/), { target: { value: "-6" } });
    expect(slider(/下界/).value).toBe("-6");
    expect(Number(band(container).getAttribute("width"))).toBeGreaterThanOrEqual(0);
  });

  it("names the empty set when the bounds are equal", () => {
    openInterval();
    fireEvent.change(slider(/下界/), { target: { value: "5" } });
    expect(screen.getByText(/5 < x < 5.*空集/)).toBeTruthy();
  });
});

describe("NumberLineConcepts points", () => {
  it("opens and closes a point's detail from the keyboard", () => {
    render(<NumberLineConcepts />);
    const zero = screen.getByRole("button", { name: "整数 0" });
    expect(zero.getAttribute("tabindex")).toBe("0");
    expect(zero.getAttribute("aria-pressed")).toBe("false");

    fireEvent.keyDown(zero, { key: "Enter" });
    expect(zero.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("加法单位元，既非正也非负")).toBeTruthy();

    const space = new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true });
    act(() => {
      zero.dispatchEvent(space);
    });
    // Space must not scroll the article while it toggles the point.
    expect(space.defaultPrevented).toBe(true);
  });

  it("places 22/7 at its own value and marks non-terminating values as approximate", () => {
    render(<NumberLineConcepts />);
    fireEvent.click(screen.getByRole("button", { name: /有理数/ }));
    fireEvent.click(screen.getByRole("button", { name: "有理数 22/7" }));
    expect(screen.getByText("≈ 3.14286")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "有理数 3/4" }));
    expect(screen.getByText("0.75")).toBeTruthy();
  });
});

it("releases details when their layer is hidden", async () => {
  render(<NumberLineConcepts />);
  const button = (name: string | RegExp) => screen.getByRole("button", { name });
  fireEvent.click(button("整数 0"));
  fireEvent.click(button(/^整数.*Integers/));
  fireEvent.click(button(/^有理数.*Rational/));
  fireEvent.focus(button("有理数 1/4"));
  expect(document.body.textContent).toContain("四分之一");
  await waitFor(() => expect(document.body.textContent).not.toContain("加法单位元"));
});
