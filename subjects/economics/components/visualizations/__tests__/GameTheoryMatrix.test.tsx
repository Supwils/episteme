// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { GameTheoryMatrix } from "../GameTheoryMatrix";

afterEach(cleanup);

it("shows the selected outcome immediately and clears it on reset or game change", () => {
  render(<GameTheoryMatrix />);
  const cooperate = screen.getByRole("button", { name: /合作.*合作.*收益 3, 3/ });
  fireEvent.click(cooperate);
  expect(cooperate.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("status").textContent).toContain("玩家 A 收益3");

  const defect = screen.getByRole("button", { name: /背叛.*背叛.*收益 1, 1/ });
  fireEvent.click(defect);
  expect(cooperate.getAttribute("aria-pressed")).toBe("false");
  expect(defect.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("status").textContent).toContain("玩家 A 收益1");
  fireEvent.click(screen.getByRole("button", { name: "重置" }));
  expect(screen.queryByRole("status")).toBeNull();

  fireEvent.click(defect);
  fireEvent.click(screen.getByRole("button", { name: "猎鹿博弈" }));
  expect(screen.queryByRole("status")).toBeNull();
  expect(screen.getByRole("button", { name: /猎鹿.*猎鹿.*收益 5, 5/ })).toBeTruthy();
});

it("names and highlights the actual pure outcomes in the game of chicken", () => {
  render(<GameTheoryMatrix />);
  fireEvent.click(screen.getByRole("button", { name: "胆小鬼博弈" }));
  const turnThenStraight = screen.getByRole("button", { name: /转向.*直行.*纯策略均衡/ });
  const straightThenTurn = screen.getByRole("button", { name: /直行.*转向.*纯策略均衡/ });
  expect(turnThenStraight).toBeTruthy();
  expect(straightThenTurn).toBeTruthy();
  expect(screen.getByText("(转向, 直行) 和 (直行, 转向)")).toBeTruthy();
});
