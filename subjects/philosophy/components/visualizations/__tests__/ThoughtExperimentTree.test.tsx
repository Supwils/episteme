// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

// Records each `animate` target on the element: the scene tests read where the
// trolley is sent, which a stub that drops motion props would hide.
vi.mock("framer-motion", async () => {
  const { createElement } = await import("react");
  type Props = Record<string, unknown>;
  const stubs = new Map<string, (props: Props) => unknown>();
  const stubFor = (tag: string) => {
    const existing = stubs.get(tag);
    if (existing) return existing;
    const stub = ({ animate, initial: _i, exit: _e, transition: _t, ...rest }: Props) =>
      createElement(tag, {
        ...rest,
        "data-animate": animate ? JSON.stringify(animate) : undefined,
      });
    stubs.set(tag, stub);
    return stub;
  };
  return {
    motion: new Proxy({}, { get: (_target, tag: string) => stubFor(tag) }),
    AnimatePresence: ({ children }: { children?: unknown }) => children,
  };
});

import ThoughtExperimentTree from "../ThoughtExperimentTree";

afterEach(cleanup);

function choose(scenario: string, choice: RegExp) {
  render(<ThoughtExperimentTree />);
  fireEvent.click(screen.getByRole("button", { name: scenario }));
  fireEvent.click(screen.getByRole("button", { name: choice }));
}

function sceneLabelX(label: string): number {
  const text = Array.from(document.querySelectorAll("svg text")).find(
    (candidate) => candidate.textContent === label
  );
  if (!text) throw new Error(`scene label ${label} missing`);
  return Number(text.getAttribute("x"));
}

/** Where the trolley's centre starts and where its `animate` target leaves it. */
function trolleyTravel(): { from: number; to: number } {
  const group = Array.from(document.querySelectorAll("svg g")).find(
    (candidate) => candidate.textContent === "TROLLEY"
  );
  const rect = group?.querySelector("rect");
  if (!group || !rect) throw new Error("trolley missing");
  const from = Number(rect.getAttribute("x")) + Number(rect.getAttribute("width")) / 2;
  const target = JSON.parse(group.getAttribute("data-animate") ?? "{}") as {
    x?: number | number[];
  };
  const shift = Array.isArray(target.x) ? (target.x.at(-1) ?? 0) : (target.x ?? 0);
  return { from, to: from + shift };
}

const OUTCOMES: [scenario: string, choice: RegExp, victims: string][] = [
  ["经典电车难题", /^拉动杠杆/, "1人"],
  ["经典电车难题", /^不拉杠杆/, "5人"],
  ["胖子变体", /^推胖子下桥/, "胖子"],
  ["胖子变体", /^不推/, "5人"],
  ["环形变体", /^让电车转向侧轨/, "1人（挡车）"],
  ["环形变体", /^不干预/, "5人"],
];

describe("ThoughtExperimentTree trolley scene", () => {
  it.each(OUTCOMES)("%s / %s runs the trolley forward to %s", (scenario, choice, victims) => {
    choose(scenario, choice);
    const { from, to } = trolleyTravel();
    const victimsX = sceneLabelX(victims);

    expect(to).toBeGreaterThan(from);
    expect(Math.abs(victimsX - to)).toBeLessThan(Math.abs(victimsX - from));
  });
});

describe("ThoughtExperimentTree wording", () => {
  it("says that swerving hits the wall and going straight hits the pedestrians", () => {
    render(<ThoughtExperimentTree />);
    fireEvent.click(screen.getByRole("button", { name: "自动驾驶" }));
    expect(screen.getByText("转向撞墙会牺牲车主（你），直行会撞上行人。")).toBeTruthy();
  });

  it("does not call the doing/allowing distinction the doctrine of double effect", () => {
    choose("经典电车难题", /^不拉杠杆/);
    const deontology = screen.getByText("Deontology").parentElement?.textContent ?? "";
    expect(deontology).toContain("作为与不作为之分");
    expect(deontology).not.toMatch(/Double Effect|双重效果|康德/);
  });

  it("places double effect where it applies: pulling the lever", () => {
    choose("经典电车难题", /^拉动杠杆/);
    const deontology = screen.getByText("Deontology").parentElement?.textContent ?? "";
    expect(deontology).toContain("双重效果原则");
    expect(deontology).toContain("阿奎那");
  });
});
