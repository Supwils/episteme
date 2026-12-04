// @vitest-environment happy-dom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PrisonersDilemma } from "../PrisonersDilemma";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("prisoner's dilemma round results", () => {
  it("keeps the completed round visible while selecting the next strategy", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.8);
    render(<PrisonersDilemma />);
    const play = screen.getByRole("button", { name: "执行博弈" });
    fireEvent.click(screen.getByRole("button", { name: "合作" }));
    fireEvent.click(play);
    const result = within(screen.getByRole("status"));
    expect(result.getByText("你: 合作 · 对手: 合作")).toBeTruthy();
    expect(result.getAllByText("3")).toHaveLength(2);

    const defect = screen.getByRole("button", { name: "背叛" });
    fireEvent.click(defect);
    expect(defect.getAttribute("aria-pressed")).toBe("true");
    expect(result.queryByText("你: 合作 · 对手: 合作")).toBeTruthy();
    expect(result.getAllByText("3")).toHaveLength(2);
    expect(screen.getAllByRole("listitem")).toHaveLength(1);

    fireEvent.click(play);
    expect(result.getByText("你: 背叛 · 对手: 合作")).toBeTruthy();
    expect(result.getByText("5")).toBeTruthy();
    expect(result.getByText("0")).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);

    fireEvent.click(screen.getByRole("button", { name: "重置博弈" }));
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.queryByRole("list", { name: "历史记录" })).toBeNull();
  });

  it("keeps the actual round numbers and visible results when older rounds roll out", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.8);
    render(<PrisonersDilemma />);
    const play = screen.getByRole<HTMLButtonElement>("button", { name: "执行博弈" });
    expect(play.disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "背叛" }));
    for (let round = 1; round <= 11; round++) fireEvent.click(play);

    const history = within(screen.getByRole("list", { name: "历史记录" })).getAllByRole("listitem");
    expect(history).toHaveLength(10);
    expect(history[0]?.textContent).toContain("第 2 轮");
    expect(history.at(-1)?.textContent).toContain("第 11 轮");
    expect(history.at(-1)?.textContent).toContain("你 5 分 · 对手 0 分");

    fireEvent.click(screen.getByRole("button", { name: "重置博弈" }));
    fireEvent.click(screen.getByRole("button", { name: "合作" }));
    fireEvent.click(play);
    expect(screen.getByRole("listitem").textContent).toContain("第 1 轮");
  });
});
