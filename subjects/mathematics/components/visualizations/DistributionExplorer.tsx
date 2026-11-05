"use client";

import { useState, useCallback } from "react";

import {
  INITIAL_PARAMS,
  updateDistributionParameter,
  getDistributionSummary,
  type DistributionType,
  type DistributionParams,
} from "./distribution-model";
import { DISTRIBUTIONS, REAL_WORLD_EXAMPLES } from "./distribution-catalog";
import { DistributionPlot } from "./DistributionPlot";
import { DistributionControls } from "./DistributionControls";
import "./distribution-explorer.css";

export default function DistributionExplorer() {
  const [activeType, setActiveType] = useState<DistributionType>("normal");
  const [params, setParams] = useState<DistributionParams>(INITIAL_PARAMS);
  const [showComparison, setShowComparison] = useState(false);
  const [sigmaRegion, setSigmaRegion] = useState<1 | 2 | 3>(1);

  const updateParam = useCallback(
    <K extends keyof DistributionParams>(key: K, value: DistributionParams[K]) => {
      setParams((prev) => updateDistributionParameter(prev, key, value));
    },
    []
  );

  const activeConfig = DISTRIBUTIONS.find((d) => d.type === activeType)!;
  const color = activeConfig.color;

  const probabilityCalc = getDistributionSummary(activeType, params);

  const handleDistributionSwitch = useCallback((type: DistributionType) => {
    setActiveType(type);
    setParams(INITIAL_PARAMS);
  }, []);

  return (
    <div className="distribution-explorer border-border-faint bg-bg-panel overflow-hidden border backdrop-blur-md">
      {/* Header */}
      <div className="border-border-faint flex items-center justify-between border-b px-6 py-4">
        <div>
          <h2 className="font-display text-fg-primary text-xl font-semibold tracking-tight">
            概率分布探索器
          </h2>
          <p className="text-fg-muted mt-0.5 font-mono text-[10px] tracking-[0.22em] uppercase">
            Distribution Explorer
          </p>
        </div>
        <button
          onClick={() => setShowComparison(!showComparison)}
          className="border-border-faint bg-bg-elevated hover:border-fg-disabled/30 text-fg-secondary cursor-pointer border px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase transition-colors"
        >
          {showComparison ? "隐藏对比" : "叠加对比"}
        </button>
      </div>

      {/* Distribution selector tabs */}
      <div className="border-border-faint flex gap-1 border-b px-4 py-2">
        {DISTRIBUTIONS.map((dist) => (
          <button
            key={dist.type}
            onClick={() => handleDistributionSwitch(dist.type)}
            className={`cursor-pointer px-4 py-2 font-mono text-[11px] tracking-wider uppercase transition-all ${
              activeType === dist.type
                ? "text-fg-primary border-b-2"
                : "text-fg-muted hover:text-fg-secondary"
            }`}
            style={
              activeType === dist.type
                ? { borderBottomColor: dist.color, color: dist.color }
                : undefined
            }
          >
            {dist.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-6 p-6 lg:flex-row">
        {/* Chart area */}
        <DistributionPlot
          activeType={activeType}
          params={params}
          color={color}
          showComparison={showComparison}
          sigmaRegion={sigmaRegion}
          setSigmaRegion={setSigmaRegion}
        />

        {/* Controls panel */}
        <div className="w-full shrink-0 space-y-5 lg:w-72">
          <DistributionControls
            activeType={activeType}
            params={params}
            color={color}
            updateParam={updateParam}
          />

          {/* Probability calculations */}
          <div>
            <p className="text-fg-disabled mb-3 font-mono text-[9px] tracking-[0.22em] uppercase">
              概率计算
            </p>
            <div className="space-y-2">
              {probabilityCalc.map((calc, i) => (
                <div
                  key={i}
                  className="border-border-faint bg-bg-elevated flex items-center justify-between border px-3 py-2"
                >
                  <span className="text-fg-muted font-mono text-[10px]">{calc.label}</span>
                  <span className="font-mono text-[11px] font-semibold" style={{ color }}>
                    {calc.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Formula */}
          <div>
            <p className="text-fg-disabled mb-3 font-mono text-[9px] tracking-[0.22em] uppercase">
              概率密度/质量函数
            </p>
            <div className="border-border-faint bg-bg-elevated border px-4 py-3">
              {activeType === "normal" && (
                <code className="text-accent-cyan text-[11px] leading-relaxed">
                  f(x) = (1/(σ√2π)) · e<sup>-(x-μ)²/(2σ²)</sup>
                </code>
              )}
              {activeType === "uniform" && (
                <code className="text-accent-cyan text-[11px] leading-relaxed">
                  f(x) = 1/(b-a), a ≤ x ≤ b
                </code>
              )}
              {activeType === "exponential" && (
                <code className="text-accent-cyan text-[11px] leading-relaxed">
                  f(x) = λ·e<sup>-λx</sup>, x ≥ 0
                </code>
              )}
              {activeType === "binomial" && (
                <code className="text-accent-cyan text-[11px] leading-relaxed">
                  P(X=k) = C(n,k)·p<sup>k</sup>·(1-p)<sup>n-k</sup>
                </code>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Real-world examples */}
      <div className="border-border-faint border-t px-6 py-5">
        <p className="text-fg-disabled mb-4 font-mono text-[9px] tracking-[0.22em] uppercase">
          现实案例 — {activeConfig.label}
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {REAL_WORLD_EXAMPLES[activeType].map((example, i) => (
            <div
              key={i}
              className="border-border-faint bg-bg-elevated group hover:border-fg-disabled/30 border p-4 transition-all duration-300"
            >
              <div className="mb-2 text-2xl">{example.icon}</div>
              <h4 className="font-display text-fg-primary text-sm font-semibold">
                {example.title}
              </h4>
              <p className="text-fg-muted mt-1 text-[12px] leading-relaxed">
                {example.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
