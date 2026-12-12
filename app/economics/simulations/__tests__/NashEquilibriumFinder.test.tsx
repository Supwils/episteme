// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { NashEquilibriumFinder } from "../NashEquilibriumFinder";
import {
  solveNashEquilibria,
  type PayoffMatrix,
  type ProbabilityRange,
} from "@/subjects/economics/lib/nash-equilibrium";

afterEach(cleanup);

function setPayoffs(payoffs: number[]) {
  screen.getAllByRole("spinbutton").forEach((input, index) => {
    fireEvent.change(input, { target: { value: String(payoffs[index]) } });
  });
}

it("states the pure equilibrium and keeps the matrix result available when an input is edited", () => {
  render(<NashEquilibriumFinder />);
  expect(screen.getByText("玩家1选「下」、玩家2选「右」")).toBeTruthy();
  const payoff = screen.getByRole<HTMLInputElement>("spinbutton", {
    name: "玩家1在上左的收益",
  });
  fireEvent.change(payoff, { target: { value: "" } });
  expect(payoff.value).toBe("");
  expect(screen.getByText("填写全部 8 个收益后即可求解。")).toBeTruthy();
  expect(screen.queryByText("玩家1选「下」、玩家2选「右」")).toBeNull();
});

it("finds the mixed equilibrium in a matching pennies game with no pure equilibrium", () => {
  render(<NashEquilibriumFinder />);
  setPayoffs([1, -1, -1, 1, -1, 1, 1, -1]);

  expect(screen.getByText("没有纯策略均衡。")).toBeTruthy();
  const mixed = screen.getByRole("list", { name: "含混合策略的均衡" });
  expect(
    within(mixed).getByText("玩家1选「上」的概率 50%，玩家2选「左」的概率 50%。")
  ).toBeTruthy();
});

it.each([100_000, 1e20])("keeps a mixture visible with a payoff of %d", (large) => {
  render(<NashEquilibriumFinder />);
  setPayoffs([large, -1, -1, 0, 0, large, 0, 0]);
  expect(screen.getByText("没有纯策略均衡。")).toBeTruthy();
  const mixed = screen.getByRole("list", { name: "含混合策略的均衡" });
  expect(
    within(mixed).getByText("玩家1选「上」的概率 >99.99%，玩家2选「左」的概率 <0.01%。")
  ).toBeTruthy();
});

it("reports one-sided probability ranges and the two-player mixture in the same game", () => {
  render(<NashEquilibriumFinder />);
  setPayoffs([2, 0, 1, 0, 0, 0, 2, 0]);
  const mixed = screen.getByRole("list", { name: "含混合策略的均衡" });
  const outcomes = within(mixed)
    .getAllByRole("listitem")
    .map((item) => item.textContent);

  expect(outcomes).toContain("玩家1选「上」的概率 0% 至 100%，玩家2选「左」的概率 33.33%。");
  expect(outcomes).toContain("玩家1选「上」的概率 100%，玩家2选「左」的概率 33.33% 至 100%。");
  expect(outcomes).toContain("玩家1选「上」的概率 0%，玩家2选「左」的概率 0% 至 33.33%。");
});

it("collapses equivalent ranges when both players always receive the same payoff", () => {
  render(<NashEquilibriumFinder />);
  setPayoffs(Array(8).fill(2));
  const mixed = screen.getByRole("list", { name: "含混合策略的均衡" });
  const outcomes = within(mixed).getAllByRole("listitem");
  expect(outcomes).toHaveLength(1);
  expect(outcomes[0]?.textContent).toBe(
    "玩家1选「上」的概率 0% 至 100%，玩家2选「左」的概率 0% 至 100%。"
  );
});

it("matches direct best-response checks for every game with payoffs of -1, 0 or 1", () => {
  const probabilities = [0, 1 / 6, 1 / 3, 5 / 12, 1 / 2, 7 / 12, 2 / 3, 5 / 6, 1];
  const tolerance = 1e-12;
  const contains = ({ min, max }: ProbabilityRange, value: number) =>
    value >= min - tolerance && value <= max + tolerance;

  for (let game = 0; game < 3 ** 8; game++) {
    const encodedPayoff = (index: number) => (Math.floor(game / 3 ** index) % 3) - 1;
    const matrix: PayoffMatrix<number> = [
      [
        [encodedPayoff(0), encodedPayoff(1)],
        [encodedPayoff(2), encodedPayoff(3)],
      ],
      [
        [encodedPayoff(4), encodedPayoff(5)],
        [encodedPayoff(6), encodedPayoff(7)],
      ],
    ];
    const [[ul, ur], [dl, dr]] = matrix;
    const { pure, mixed } = solveNashEquilibria(matrix);

    for (const up of probabilities) {
      for (const left of probabilities) {
        const upPayoff = ul[0] * left + ur[0] * (1 - left);
        const downPayoff = dl[0] * left + dr[0] * (1 - left);
        const leftPayoff = ul[1] * up + dl[1] * (1 - up);
        const rightPayoff = ur[1] * up + dr[1] * (1 - up);
        const bestResponses =
          up * upPayoff + (1 - up) * downPayoff >= Math.max(upPayoff, downPayoff) - tolerance &&
          left * leftPayoff + (1 - left) * rightPayoff >=
            Math.max(leftPayoff, rightPayoff) - tolerance;
        const included =
          pure.some(([row, column]) => up === 1 - row && left === 1 - column) ||
          mixed.some(
            (equilibrium) => contains(equilibrium.up, up) && contains(equilibrium.left, left)
          );
        if (included !== bestResponses) {
          throw new Error(`Payoffs ${JSON.stringify(matrix)}, probabilities ${up}, ${left}`);
        }
      }
    }
  }
});

it("preserves a strict best response when the other payoff difference overflows", () => {
  const solution = solveNashEquilibria([
    [
      [Number.MAX_VALUE, -1],
      [-Number.MIN_VALUE, 1],
    ],
    [
      [-Number.MAX_VALUE, 1],
      [0, -1],
    ],
  ]);
  expect(solution.pure).toEqual([]);
  expect(solution.mixed).toHaveLength(1);
  expect(solution.mixed[0]?.left.min).toBeGreaterThan(0);
});
