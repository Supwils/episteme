"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { STRATEGY_INDICES, type StrategyIndex } from "@/subjects/economics/lib/nash-equilibrium";
import { PRISONERS_DILEMMA_PAYOFFS } from "@/subjects/economics/lib/prisoners-dilemma";

const STRATEGIES = ["合作", "背叛"] as const;
const HISTORY_LIMIT = 10;

type Round = {
  number: number;
  player: StrategyIndex;
  opponent: StrategyIndex;
  pPayoff: number;
  oPayoff: number;
};

export function PrisonersDilemma() {
  const reduce = usePrefersReducedMotion();
  const [strategy, setStrategy] = useState<StrategyIndex | null>(null);
  const [history, setHistory] = useState<Round[]>([]);
  const result = history.at(-1);
  const historyLabel = useId();

  const play = () => {
    if (strategy === null) return;
    const opponent = Math.random() > 0.5 ? 0 : 1;
    const [pPayoff, oPayoff] = PRISONERS_DILEMMA_PAYOFFS[strategy][opponent];
    setHistory((previous) => [
      ...previous.slice(1 - HISTORY_LIMIT),
      { number: (previous.at(-1)?.number ?? 0) + 1, player: strategy, opponent, pPayoff, oPayoff },
    ]);
  };

  const reset = () => {
    setStrategy(null);
    setHistory([]);
  };

  return (
    <div className="chart-container">
      <h3 className="font-display text-fg-primary mb-4 text-lg font-semibold">囚徒困境</h3>
      <p className="text-fg-secondary mb-4 text-sm">
        对手每轮以一半概率合作。先选策略，再执行一轮比较双方收益。
      </p>

      <div className="border-border-faint mb-4 overflow-hidden rounded-lg border">
        <table className="w-full text-sm" aria-label="囚徒困境收益矩阵">
          <thead>
            <tr className="border-border-faint border-b">
              <td />
              {STRATEGIES.map((action) => (
                <th
                  key={action}
                  scope="col"
                  className="text-fg-secondary p-2 font-mono text-[10px]"
                >
                  对手{action}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {STRATEGY_INDICES.map((row) => (
              <tr key={row} className="border-border-faint not-last:border-b">
                <th scope="row" className="text-fg-secondary p-2 font-mono text-[10px]">
                  你{STRATEGIES[row]}
                </th>
                {PRISONERS_DILEMMA_PAYOFFS[row].map(([player, opponent], column) => (
                  <td key={column} className="text-fg-primary p-2 text-center">
                    {player}, {opponent}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <button
          type="button"
          onClick={() => setStrategy(0)}
          aria-pressed={strategy === 0}
          className={`sim-button ${strategy === 0 ? "!bg-accent-green/20 !border-accent-green/50 !text-accent-green" : ""}`}
        >
          合作
        </button>
        <button
          type="button"
          onClick={() => setStrategy(1)}
          aria-pressed={strategy === 1}
          className={`sim-button ${strategy === 1 ? "!bg-accent-copper/20 !border-accent-copper/50 !text-accent-copper" : ""}`}
        >
          背叛
        </button>
        <button
          type="button"
          onClick={play}
          disabled={strategy === null}
          className="sim-button disabled:opacity-50"
          aria-label="执行博弈"
        >
          博弈
        </button>
        <button
          type="button"
          onClick={reset}
          className="sim-button opacity-60"
          aria-label="重置博弈"
        >
          重置
        </button>
      </div>

      {result && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="data-panel mb-4"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="data-label">你的收益</span>
              <span
                className={`data-value ${result.pPayoff >= 3 ? "stat-positive" : "stat-negative"}`}
              >
                {" "}
                {result.pPayoff}
              </span>
            </div>
            <div className="text-right">
              <span className="data-label">对手收益</span>
              <span
                className={`data-value ${result.oPayoff >= 3 ? "stat-positive" : "stat-negative"}`}
              >
                {" "}
                {result.oPayoff}
              </span>
            </div>
          </div>
          <p className="text-fg-muted mt-2 text-xs">
            你: {STRATEGIES[result.player]} · 对手: {STRATEGIES[result.opponent]}
          </p>
        </motion.div>
      )}

      {history.length > 0 && (
        <div>
          <p className="data-label mb-2" id={historyLabel}>
            历史记录
          </p>
          <ol
            className="text-fg-secondary grid grid-cols-1 gap-2 text-xs sm:grid-cols-2"
            aria-labelledby={historyLabel}
          >
            {history.map((round) => (
              <li
                key={round.number}
                className="border-border-faint flex flex-wrap gap-x-3 gap-y-1 rounded border px-2 py-1.5 tabular-nums"
              >
                <span className="text-fg-muted">第 {round.number} 轮</span>
                <span>
                  你 {round.pPayoff} 分 · 对手 {round.oPayoff} 分
                </span>
                <span className="text-fg-muted">
                  {STRATEGIES[round.player]} / {STRATEGIES[round.opponent]}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
