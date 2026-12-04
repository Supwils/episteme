// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", () => import("./motion-stub"));

import ShipOfTheseus from "../ShipOfTheseus";

afterEach(cleanup);

const plankButtons = () => screen.getAllByRole("button", { name: /块木板/ });
const originalCount = () => screen.getByText("原始木板").previousElementSibling?.textContent;

describe("ShipOfTheseus plank keyboard access", () => {
  it("exposes every plank as a focusable, labelled button", () => {
    render(<ShipOfTheseus />);
    const planks = plankButtons();
    expect(planks).toHaveLength(20);
    for (const plank of planks) expect(plank.getAttribute("tabindex")).toBe("0");
    expect(planks[0]!.getAttribute("aria-label")).toBe("第 1 块木板，原始，按回车替换");
  });

  it("replaces a plank with Enter or Space and says so in its label", () => {
    render(<ShipOfTheseus />);
    const [first, second] = plankButtons();

    fireEvent.keyDown(first!, { key: "Enter" });
    expect(first!.getAttribute("aria-label")).toBe("第 1 块木板，已替换");
    expect(first!.getAttribute("aria-disabled")).toBe("true");
    expect(originalCount()).toBe("19");

    // Space must not scroll the page: the default action is cancelled.
    expect(fireEvent.keyDown(second!, { key: " " })).toBe(false);
    expect(originalCount()).toBe("18");

    fireEvent.keyDown(second!, { key: "a" });
    fireEvent.keyDown(first!, { key: "Enter" });
    expect(originalCount()).toBe("18");
    expect(screen.getByText("已替换").previousElementSibling?.textContent).toBe("2");
  });

  it("keeps a replaced plank in the tab order so focus is not dropped", () => {
    render(<ShipOfTheseus />);
    const first = plankButtons()[0]!;
    fireEvent.keyDown(first, { key: "Enter" });
    expect(first.getAttribute("tabindex")).toBe("0");
  });
});
