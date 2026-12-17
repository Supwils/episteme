// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", () => import("./motion-stub"));

import ChineseRoom from "../ChineseRoom";
import ExperienceMachine from "../ExperienceMachine";

afterEach(cleanup);

describe("binary diagrams use the pair instead of sage and gold", () => {
  it("draws the Chinese room input and output as different strokes with readable labels", () => {
    render(<ChineseRoom />);
    const svg = document.querySelector("svg");
    expect(svg?.innerHTML).toContain("var(--pair-warm)");
    expect(svg?.innerHTML).toContain("var(--pair-cool)");
    expect(svg?.innerHTML).not.toContain("var(--color-accent-gold)");
    expect(svg?.innerHTML).not.toContain("var(--color-accent-sage)");
    expect(screen.getByText("输入").getAttribute("fill")).toBe("var(--color-fg-primary)");
    expect(screen.getByText("输出").getAttribute("fill")).toBe("var(--color-fg-primary)");
  });

  it("colors reality and the machine with the two pair fills", () => {
    render(<ExperienceMachine />);
    expect(screen.getByText("100%").getAttribute("style")).toContain("--pair-cool");
    expect(screen.getByText("0%").getAttribute("style")).toContain("--pair-warm");
    const html = document.body.innerHTML;
    expect(html).toContain("var(--pair-cool)");
    expect(html).toContain("var(--pair-warm)");
  });
});
