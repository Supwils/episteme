// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", () => import("./motion-stub"));

import VeilOfIgnorance from "../VeilOfIgnorance";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function setSlider(name: string, value: number) {
  fireEvent.change(screen.getByRole("slider", { name: new RegExp(name) }), {
    target: { value: String(value) },
  });
}

function revealedValue(label: string): number {
  return Number(screen.getByText(label).previousElementSibling?.textContent);
}

/** Math.random() === 0 gives the worst draw and lands "you" on the bottom tier. */
function liftVeilAsPoorest() {
  vi.spyOn(Math, "random").mockReturnValue(0);
  fireEvent.click(screen.getByRole("button", { name: "揭开无知之幕" }));
}

describe("VeilOfIgnorance minimum income", () => {
  it("guarantees the bottom tier the chosen floor even with no equality", () => {
    render(<VeilOfIgnorance />);
    setSlider("财富平等度", 0);
    setSlider("最低收入保障", 100);
    liftVeilAsPoorest();
    expect(revealedValue("财富")).toBe(100);
  });

  it("leaves the bottom tier with nothing when there is no guarantee", () => {
    render(<VeilOfIgnorance />);
    setSlider("财富平等度", 0);
    setSlider("最低收入保障", 0);
    liftVeilAsPoorest();
    expect(revealedValue("财富")).toBe(0);
  });

  it("derives health, education and happiness from the guaranteed wealth", () => {
    render(<VeilOfIgnorance />);
    setSlider("财富平等度", 0);
    setSlider("医疗保障", 0);
    setSlider("教育资源", 0);
    setSlider("最低收入保障", 40);
    liftVeilAsPoorest();

    // wealth 40 -> health 40*0.2, education 40*0.3, happiness 40*0.3 + 8*0.3 + 12*0.2
    expect(revealedValue("财富")).toBe(40);
    expect(revealedValue("健康")).toBe(8);
    expect(revealedValue("教育")).toBe(12);
    expect(revealedValue("幸福")).toBe(17);
  });

  it("does not pull down anyone already above the floor", () => {
    render(<VeilOfIgnorance />);
    setSlider("财富平等度", 100);
    setSlider("最低收入保障", 30);
    liftVeilAsPoorest();
    expect(revealedValue("财富")).toBe(100);
  });
});
