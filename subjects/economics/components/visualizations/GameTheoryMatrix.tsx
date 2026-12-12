"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import {
  solveNashEquilibria,
  STRATEGY_INDICES,
  type PayoffMatrix,
  type StrategyIndex,
} from "@/subjects/economics/lib/nash-equilibrium";
import { PRISONERS_DILEMMA_PAYOFFS } from "@/subjects/economics/lib/prisoners-dilemma";
import "./game-theory-matrix.css";

type GameType = "prisoner" | "chicken" | "stag-hunt";

interface GameConfig {
  label: string;
  labelEn: string;
  description: string;
  strategies: readonly [string, string];
  payoffs: PayoffMatrix<number>;
  dominantStrategy: StrategyIndex | null;
  insight: string;
}

const GAMES: Record<GameType, GameConfig> = {
  prisoner: {
    label: "囚徒困境",
    labelEn: "Prisoner's Dilemma",
    description:
      "两个囚犯面临合作或背叛的选择。尽管双方合作能获得更好的集体结果，但个体理性导致双方都选择背叛。",
    strategies: ["合作", "背叛"],
    payoffs: PRISONERS_DILEMMA_PAYOFFS,
    dominantStrategy: 1,
    insight:
      "个体理性 ≠ 集体理性。纳什均衡（背叛, 背叛）是帕累托次优的，这揭示了市场失灵的根源之一。",
  },
  chicken: {
    label: "胆小鬼博弈",
    labelEn: "Game of Chicken",
    description:
      "两辆车相向而行，谁先转向谁是\u201C胆小鬼\u201D。如果都不转向则两败俱伤。这描述了核威慑、价格战等对峙场景。",
    strategies: ["转向", "直行"],
    payoffs: [
      [
        [0, 0],
        [-1, 1],
      ],
      [
        [1, -1],
        [-5, -5],
      ],
    ],
    dominantStrategy: null,
    insight:
      "两个纯策略纳什均衡都存在——关键是谁先行动或做出承诺。这解释了为什么\u201C疯狂\u201D有时是理性策略。",
  },
  "stag-hunt": {
    label: "猎鹿博弈",
    labelEn: "Stag Hunt",
    description:
      "两个猎人可以合作猎鹿（高收益但需要双方合作）或单独猎兔（低收益但有保障）。这描述了信任与协作的困境。",
    strategies: ["猎鹿", "猎兔"],
    payoffs: [
      [
        [5, 5],
        [0, 3],
      ],
      [
        [3, 0],
        [3, 3],
      ],
    ],
    dominantStrategy: null,
    insight:
      "两人都猎鹿和两人都猎兔是两个纯策略均衡。共同猎鹿的收益更高，但每个人都得相信对方也会猎鹿。",
  },
};

const STRATEGY_COLORS = ["#6bae8a", "#d47850"] as const;

export function GameTheoryMatrix() {
  const [gameType, setGameType] = useState<GameType>("prisoner");
  const [selection, setSelection] = useState<[StrategyIndex, StrategyIndex] | null>(null);
  const reduce = usePrefersReducedMotion();

  const game = GAMES[gameType];
  const { pure } = solveNashEquilibria(game.payoffs);
  const selectedPayoff = selection ? game.payoffs[selection[0]][selection[1]] : null;
  const dominant = game.dominantStrategy === null ? "无" : game.strategies[game.dominantStrategy];

  return (
    <div className="w-full">
      <div className="mb-6 flex flex-wrap gap-2">
        {(Object.keys(GAMES) as GameType[]).map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={gameType === type}
            onClick={() => {
              setGameType(type);
              setSelection(null);
            }}
            className={`sim-button ${gameType === type ? "!bg-accent-gold/20 !border-accent-gold/50" : ""}`}
          >
            {GAMES[type].label}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <h4 className="font-display text-fg-primary text-base font-semibold">
          {game.label}
          <span className="text-fg-muted ml-2 font-mono text-xs italic">{game.labelEn}</span>
        </h4>
        <p className="text-fg-secondary mt-1 text-sm leading-relaxed">{game.description}</p>
      </div>

      <div className="mb-6 flex justify-center">
        <div className="relative w-full max-w-[340px]">
          <div className="mb-2 text-center">
            <span className="text-fg-muted font-mono text-[10px] tracking-[0.2em] uppercase">
              玩家 B（列）
            </span>
          </div>

          <div className="flex items-start gap-0">
            <div className="mr-2 flex h-full items-center pt-[52px]">
              <span
                className="text-fg-muted font-mono text-[10px] tracking-[0.2em] uppercase"
                style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}
              >
                玩家 A（行）
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-[2px] grid grid-cols-3 gap-[2px]">
                <span aria-hidden="true" />
                {STRATEGY_INDICES.map((column) => (
                  <div
                    key={column}
                    className="flex h-10 items-center justify-center rounded-t-md font-mono text-[11px] font-semibold tracking-wider"
                    style={{
                      backgroundColor: `${STRATEGY_COLORS[column]}15`,
                      color: STRATEGY_COLORS[column],
                      border: `1px solid ${STRATEGY_COLORS[column]}30`,
                      borderBottom: "none",
                    }}
                  >
                    {game.strategies[column]}
                  </div>
                ))}
              </div>

              {STRATEGY_INDICES.map((row) => (
                <div key={row} className="mb-[2px] grid grid-cols-3 gap-[2px]">
                  <div
                    className="flex h-[72px] items-center justify-center rounded-l-md font-mono text-[11px] font-semibold tracking-wider"
                    style={{
                      backgroundColor: `${STRATEGY_COLORS[row]}15`,
                      color: STRATEGY_COLORS[row],
                      border: `1px solid ${STRATEGY_COLORS[row]}30`,
                      borderRight: "none",
                    }}
                  >
                    {game.strategies[row]}
                  </div>
                  {STRATEGY_INDICES.map((column) => {
                    const payoff = game.payoffs[row][column];
                    const isNE = pure.some(([r, c]) => r === row && c === column);
                    const isSelected = selection?.[0] === row && selection[1] === column;
                    return (
                      <button
                        key={column}
                        type="button"
                        onClick={() => setSelection([row, column])}
                        className={`game-cell relative flex h-[72px] flex-col items-center justify-center rounded-md border transition-colors duration-200 ${
                          isNE ? "nash-equilibrium" : ""
                        } ${isSelected ? "ring-1" : ""}`}
                        style={{
                          borderColor: isSelected
                            ? "#c8a45a"
                            : isNE
                              ? "rgba(107,174,138,0.3)"
                              : "rgba(200,164,90,0.08)",
                          backgroundColor: isSelected
                            ? "rgba(200,164,90,0.12)"
                            : isNE
                              ? "rgba(107,174,138,0.08)"
                              : "var(--color-bg-elevated)",
                          ...(isSelected ? { boxShadow: "0 0 0 1px rgba(200,164,90,0.4)" } : {}),
                        }}
                        aria-pressed={isSelected}
                        aria-label={`玩家 A ${game.strategies[row]}，玩家 B ${game.strategies[column]}，收益 ${payoff[0]}, ${payoff[1]}${isNE ? "（纯策略均衡）" : ""}`}
                      >
                        {isNE && (
                          <span className="text-accent-green bg-bg-elevated absolute -top-1 -right-1 rounded px-1 font-mono text-[7px] tracking-wider uppercase">
                            NE
                          </span>
                        )}
                        <span
                          className="font-mono text-sm font-semibold tabular-nums"
                          style={{ color: STRATEGY_COLORS[row] }}
                        >
                          {payoff[0]}
                        </span>
                        <span className="text-fg-disabled font-mono text-[9px]">,</span>
                        <span
                          className="font-mono text-sm font-semibold tabular-nums"
                          style={{ color: STRATEGY_COLORS[column] }}
                        >
                          {payoff[1]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {selection && selectedPayoff && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          className="data-panel mb-4"
          role="status"
          aria-live="polite"
        >
          <div className="mb-3 flex items-center justify-between">
            <div>
              <span className="data-label">玩家 A 收益</span>
              <span
                className={`data-value ml-2 ${selectedPayoff[0] >= 3 ? "stat-positive" : "stat-negative"}`}
              >
                {selectedPayoff[0]}
              </span>
            </div>
            <div className="text-center">
              <span className="text-fg-muted font-mono text-xs">vs</span>
            </div>
            <div className="text-right">
              <span className="data-label">玩家 B 收益</span>
              <span
                className={`data-value ml-2 ${selectedPayoff[1] >= 3 ? "stat-positive" : "stat-negative"}`}
              >
                {selectedPayoff[1]}
              </span>
            </div>
          </div>
          <p className="text-fg-muted text-xs">
            玩家 A:{" "}
            <span style={{ color: STRATEGY_COLORS[selection[0]] }}>
              {game.strategies[selection[0]]}
            </span>{" "}
            · 玩家 B:{" "}
            <span style={{ color: STRATEGY_COLORS[selection[1]] }}>
              {game.strategies[selection[1]]}
            </span>
          </p>
        </motion.div>
      )}

      <div className="mb-4 flex gap-2">
        <button type="button" onClick={() => setSelection(null)} className="sim-button opacity-70">
          重置
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div
          className="border-border-faint bg-bg-elevated rounded-lg border p-4"
          style={{ borderLeftWidth: 3, borderLeftColor: "#c8a45a" }}
        >
          <p
            className="text-fg-muted mb-2 font-mono text-[10px] tracking-[0.2em] uppercase"
            style={{ color: "#c8a45a" }}
          >
            博弈分析
          </p>
          <div className="space-y-2">
            <div>
              <span className="text-fg-muted font-mono text-[10px]">纯策略纳什均衡：</span>
              <span className="text-fg-primary font-mono text-[11px]">
                {pure
                  .map(([row, column]) => `(${game.strategies[row]}, ${game.strategies[column]})`)
                  .join(" 和 ")}
              </span>
            </div>
            <div>
              <span className="text-fg-muted font-mono text-[10px]">优势策略：</span>
              <span className="text-fg-primary font-mono text-[11px]">
                A: {dominant} · B: {dominant}
              </span>
            </div>
          </div>
        </div>
        <div
          className="border-border-faint bg-bg-elevated rounded-lg border p-4"
          style={{ borderLeftWidth: 3, borderLeftColor: "#5a9ad8" }}
        >
          <p
            className="text-fg-muted mb-2 font-mono text-[10px] tracking-[0.2em] uppercase"
            style={{ color: "#5a9ad8" }}
          >
            经济学启示
          </p>
          <p className="text-fg-secondary text-sm leading-relaxed">{game.insight}</p>
        </div>
      </div>
    </div>
  );
}
