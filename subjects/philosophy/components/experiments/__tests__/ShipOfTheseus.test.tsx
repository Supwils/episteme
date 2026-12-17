// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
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

  it("marks a replaced plank in both the fill and the board itself", () => {
    render(<ShipOfTheseus />);
    const rects = document.querySelectorAll("rect");
    expect(rects).toHaveLength(20);
    expect(rects[0]!.getAttribute("fill")).toBe("var(--pair-cool)");

    fireEvent.click(plankButtons()[0]!);
    expect(rects[0]!.getAttribute("fill")).toBe("var(--pair-warm)");
    expect(screen.getByText("新")).toBeDefined();
    expect(screen.queryByText(/绿色/)).toBeNull();
  });
});

function channel(hex: string, index: number) {
  const value = parseInt(hex.slice(1 + index * 2, 3 + index * 2), 16) / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function contrast(a: string, b: string) {
  const luminance = (hex: string) =>
    0.2126 * channel(hex, 0) + 0.7152 * channel(hex, 1) + 0.0722 * channel(hex, 2);
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

function declared(block: string, name: string) {
  const match = block.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!match?.[1]) throw new Error(`missing ${name}`);
  return match[1];
}

describe("philosophy binary pair", () => {
  const css = readFileSync(
    resolve(dirname(fileURLToPath(import.meta.url)), "../../../../../app/philosophy/globals.css"),
    "utf8"
  );
  const [observatory, notebook] = css.split("/* Notebook (light)");
  if (!observatory || !notebook) throw new Error("theme split missing");

  it.each([
    ["observatory", observatory],
    ["notebook", notebook],
  ])("keeps the two fills apart on %s surfaces", (_theme, block) => {
    const cool = declared(block, "--pair-cool");
    const warm = declared(block, "--pair-warm");
    const ink = declared(block, "--pair-ink");
    const panel = declared(block, "--color-bg-panel");
    const deep = declared(block, "--color-bg-deep");
    expect(contrast(cool, warm)).toBeGreaterThanOrEqual(3);
    expect(contrast(cool, panel)).toBeGreaterThanOrEqual(3);
    expect(contrast(warm, panel)).toBeGreaterThanOrEqual(3);
    expect(contrast(cool, deep)).toBeGreaterThanOrEqual(3);
    expect(contrast(warm, deep)).toBeGreaterThanOrEqual(3);
    expect(contrast(ink, warm)).toBeGreaterThanOrEqual(4.5);
  });
});
