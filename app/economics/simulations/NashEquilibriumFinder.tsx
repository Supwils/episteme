"use client";

import { useState } from "react";
import {
  solveNashEquilibria,
  STRATEGY_INDICES,
  type PayoffMatrix,
  type ProbabilityRange,
  type StrategyIndex,
} from "@/subjects/economics/lib/nash-equilibrium";

const ROW_LABELS = ["上", "下"] as const;
const COLUMN_LABELS = ["左", "右"] as const;
const formatPercent = new Intl.NumberFormat("zh-CN", {
  style: "percent",
  maximumFractionDigits: 2,
});

function formatProbabilityValue(value: number): string {
  const rounded = formatPercent.format(value);
  if (value > 0 && rounded === "0%") return "<0.01%";
  if (value < 1 && rounded === "100%") return ">99.99%";
  return rounded;
}

function formatProbability({ min, max }: ProbabilityRange): string {
  const start = formatProbabilityValue(min);
  return min === max ? start : `${start} 至 ${formatProbabilityValue(max)}`;
}

function parsePayoffs(draft: PayoffMatrix<string>) {
  const matrix = draft.map((row) =>
    row.map((cell) => cell.map((value) => (value === "" ? NaN : Number(value))))
  ) as PayoffMatrix<number>;
  return matrix.flat(2).every(Number.isFinite) ? matrix : null;
}

export function NashEquilibriumFinder() {
  const [draft, setDraft] = useState<PayoffMatrix<string>>([
    [
      ["3", "3"],
      ["0", "5"],
    ],
    [
      ["5", "0"],
      ["1", "1"],
    ],
  ]);

  const payoffs = parsePayoffs(draft);
  const solution = payoffs ? solveNashEquilibria(payoffs) : null;

  function updateCell(
    row: StrategyIndex,
    column: StrategyIndex,
    player: StrategyIndex,
    value: string
  ) {
    setDraft((previous) => {
      const next = previous.map((payoffRow) =>
        payoffRow.map((payoffCell) => [...payoffCell])
      ) as PayoffMatrix<string>;
      next[row][column][player] = value;
      return next;
    });
  }

  return (
    <div className="chart-container">
      <h3 className="font-display text-fg-primary mb-4 text-lg font-semibold">纳什均衡求解器</h3>
      <p className="text-fg-secondary mb-4 text-sm">
        编辑两位玩家在四种结果下的收益。矩阵高亮纯策略均衡，下方同时列出混合策略均衡。
      </p>

      <div className="border-border-faint mb-4 overflow-hidden rounded-lg border">
        <table className="w-full table-fixed text-sm" aria-label="2×2博弈矩阵">
          <thead>
            <tr className="border-border-faint border-b">
              <th
                className="text-fg-muted p-2 font-mono text-[10px] tracking-wider uppercase"
                scope="col"
              />
              <th
                className="text-accent-gold p-2 font-mono text-[10px] tracking-wider uppercase"
                scope="col"
              >
                玩家2: 左
              </th>
              <th
                className="text-accent-gold p-2 font-mono text-[10px] tracking-wider uppercase"
                scope="col"
              >
                玩家2: 右
              </th>
            </tr>
          </thead>
          <tbody>
            {STRATEGY_INDICES.map((row) => (
              <tr key={row} className={row === 0 ? "border-border-faint border-b" : ""}>
                <th
                  className="text-accent-gold p-2 font-mono text-[10px] tracking-wider uppercase"
                  scope="row"
                >
                  玩家1: {ROW_LABELS[row]}
                </th>
                {STRATEGY_INDICES.map((column) => {
                  const pure = solution?.pure.some(([r, c]) => r === row && c === column);
                  return (
                    <td
                      key={column}
                      className={`px-1.5 py-3 text-center transition-colors sm:px-3 ${pure ? "bg-accent-green/10 ring-accent-green/30 ring-1" : ""}`}
                    >
                      <div className="mx-auto grid max-w-28 grid-cols-2 gap-1">
                        {STRATEGY_INDICES.map((player) => (
                          <input
                            key={player}
                            type="number"
                            step="any"
                            aria-label={`玩家${player + 1}在${ROW_LABELS[row]}${COLUMN_LABELS[column]}的收益`}
                            value={draft[row][column][player]}
                            onChange={(event) =>
                              updateCell(row, column, player, event.target.value)
                            }
                            className={`focus-visible:ring-accent-gold w-full min-w-0 rounded bg-transparent text-center tabular-nums focus-visible:ring-1 focus-visible:outline-none ${player === 0 ? "text-accent-copper" : "text-accent-green"}`}
                          />
                        ))}
                      </div>
                      {pure && <span className="text-accent-green text-[10px]">纯策略均衡</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px]">
        <span className="text-accent-copper">● 玩家1收益（橙色数字）</span>
        <span className="text-accent-green">● 玩家2收益（绿色数字）</span>
      </div>

      <div role="status" className="text-fg-secondary space-y-3 text-sm leading-relaxed">
        {solution ? (
          <>
            {solution.pure.length ? (
              <ul aria-label="纯策略均衡" className="list-disc space-y-1 pl-5">
                {solution.pure.map(([row, column]) => (
                  <li key={`${row}-${column}`}>
                    玩家1选「{ROW_LABELS[row]}」、玩家2选「{COLUMN_LABELS[column]}」
                  </li>
                ))}
              </ul>
            ) : (
              <p>没有纯策略均衡。</p>
            )}
            {solution.mixed.length ? (
              <ul aria-label="含混合策略的均衡" className="list-disc space-y-1 pl-5">
                {solution.mixed.map(({ up, left }) => (
                  <li key={`${up.min}/${up.max}/${left.min}/${left.max}`}>
                    玩家1选「上」的概率 {formatProbability(up)}，玩家2选「左」的概率{" "}
                    {formatProbability(left)}。
                  </li>
                ))}
              </ul>
            ) : (
              <p>没有混合策略均衡。</p>
            )}
          </>
        ) : (
          <p>填写全部 8 个收益后即可求解。</p>
        )}
      </div>
    </div>
  );
}
