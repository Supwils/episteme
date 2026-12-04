// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", () => import("../../experiments/__tests__/motion-stub"));

import VirtueRadar from "../VirtueRadar";
import { CX, CY, RADIUS, VIRTUE_PAIRS } from "../virtue-radar-model";

afterEach(cleanup);

type Box = { label: string; left: number; right: number; top: number; bottom: number };

function svgTexts(): SVGTextElement[] {
  return Array.from(document.querySelectorAll<SVGTextElement>("svg text"));
}

function svgText(label: string): SVGTextElement {
  const found = svgTexts().find((text) => text.textContent === label);
  if (!found) throw new Error(`svg label ${label} missing`);
  return found;
}

/** Offset of a label's anchor from the radar centre. */
function fromCentre(label: string): { x: number; y: number; r: number } {
  const text = svgText(label);
  const x = Number(text.getAttribute("x")) - CX;
  const y = Number(text.getAttribute("y")) - CY;
  return { x, y, r: Math.hypot(x, y) };
}

/** happy-dom has no text metrics: full-width glyphs take one em, the rest 0.6 em. */
function estimatedBox(text: SVGTextElement): Box {
  const label = text.textContent ?? "";
  const size = Number(text.getAttribute("font-size"));
  const width = Array.from(label).reduce(
    (sum, char) => sum + (char.charCodeAt(0) > 0x2e7f ? size : size * 0.6),
    0
  );
  const x = Number(text.getAttribute("x"));
  const y = Number(text.getAttribute("y"));
  const centred = text.getAttribute("dominant-baseline") === "middle";
  return {
    label,
    left: x - width / 2,
    right: x + width / 2,
    top: centred ? y - size / 2 : y - size * 0.85,
    bottom: centred ? y + size / 2 : y + size * 0.15,
  };
}

const overlaps = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

function setSlider(virtueName: string, value: number) {
  fireEvent.change(screen.getByLabelText(`${virtueName}滑块`), {
    target: { value: String(value) },
  });
}

/** The summary box is a column of label/value rows; the last row is labelled 偏差. */
const verdictRow = () => screen.getByText("偏差").parentElement!;
const closeness = () =>
  verdictRow().parentElement!.firstElementChild!.lastElementChild!.textContent;
const verdict = () => verdictRow().lastElementChild!.textContent;

describe("VirtueRadar extremes", () => {
  it("puts each virtue's deficiency and excess on that virtue's own spoke", () => {
    render(<VirtueRadar />);
    fireEvent.click(screen.getByRole("button", { name: "显示过度与不足" }));

    for (const virtue of VIRTUE_PAIRS) {
      const axis = fromCentre(virtue.name);
      const deficiency = fromCentre(virtue.deficiency);
      const excess = fromCentre(virtue.excess);
      const alongAxis = (point: { x: number; y: number; r: number }) =>
        (point.x * axis.x + point.y * axis.y) / (point.r * axis.r);

      expect([virtue.deficiency, alongAxis(deficiency) > 0.99]).toEqual([virtue.deficiency, true]);
      expect([virtue.excess, alongAxis(excess) > 0.99]).toEqual([virtue.excess, true]);
      expect(deficiency.r).toBeLessThan(virtue.mean * RADIUS);
      expect(excess.r).toBeGreaterThan(virtue.mean * RADIUS);
    }
  });

  it("keeps every label clear of the others, the centre and the caption", () => {
    render(<VirtueRadar />);
    fireEvent.click(screen.getByRole("button", { name: "显示过度与不足" }));

    const boxes = svgTexts().map(estimatedBox);
    expect(boxes.length).toBe(VIRTUE_PAIRS.length * 4 + 1);
    const collisions: string[] = [];
    boxes.forEach((a, i) => {
      for (const b of boxes.slice(i + 1)) {
        if (overlaps(a, b)) collisions.push(`${a.label} × ${b.label}`);
      }
    });
    expect(collisions).toEqual([]);

    const centre: Box = {
      label: "centre",
      left: CX - 4,
      right: CX + 4,
      top: CY - 4,
      bottom: CY + 4,
    };
    expect(boxes.filter((box) => overlaps(box, centre)).map((box) => box.label)).toEqual([]);
  });
});

describe("VirtueRadar summary", () => {
  it("scores every slider at maximum excess as no virtue at all", () => {
    render(<VirtueRadar />);
    for (const virtue of VIRTUE_PAIRS) setSlider(virtue.name, 1);

    expect(closeness()).toBe("0%");
    expect(verdict()).toBe("10 项偏过度");
  });

  it("scores every slider on its mean as full virtue", () => {
    render(<VirtueRadar />);
    for (const virtue of VIRTUE_PAIRS) setSlider(virtue.name, virtue.mean);

    expect(closeness()).toBe("100%");
    expect(verdict()).toBe("接近中道");
  });

  it("does not let an excess and a deficiency cancel out", () => {
    render(<VirtueRadar />);
    for (const virtue of VIRTUE_PAIRS) setSlider(virtue.name, virtue.mean);
    setSlider("勇气", 1);
    setSlider("节制", 0.1);

    expect(verdict()).toBe("1 项偏过度 · 1 项偏不足");
    expect(closeness()).toBe("82%");
  });
});
