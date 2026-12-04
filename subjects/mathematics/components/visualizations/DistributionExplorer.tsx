"use client";

import { useState } from "react";
import {
  formatDistributionNumber,
  formatIntervalProbability,
  getDefaultInterval,
  getDistributionMoments,
  INITIAL_PARAMS,
  updateDistributionParameter,
  type DistributionParams,
  type DistributionType,
  type Range,
} from "./distribution-model";
import { DISTRIBUTIONS, REAL_WORLD_EXAMPLES } from "./distribution-catalog";
import { DistributionPlot, type DistributionView } from "./DistributionPlot";
import { DistributionControls } from "./DistributionControls";
import "./distribution-explorer.css";

const VIEWS = [
  { id: "density", label: "密度与质量" },
  { id: "cumulative", label: "累计概率" },
  { id: "comparison", label: "比较累计概率" },
] as const satisfies readonly { id: DistributionView; label: string }[];
const SIGMA_WIDTHS = [1, 2, 3] as const;

type BoundsDraft = { min: string; max: string };

const FORMULAS = {
  normal: (
    <>
      f(x) = e<sup>−(x−μ)²/(2σ²)</sup> / (σ√(2π))
    </>
  ),
  uniform: <>f(x) = 1/(b−a)，a ≤ x ≤ b</>,
  exponential: (
    <>
      f(x) = λe<sup>−λx</sup>，x ≥ 0
    </>
  ),
  binomial: (
    <>
      P(X=k) = C(n,k) · p<sup>k</sup> · (1−p)<sup>n−k</sup>
    </>
  ),
};

function parseBound(text: string): number {
  const value = text.trim();
  return /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?$/i.test(value) ? Number(value) : NaN;
}

function choiceClass(active: boolean) {
  return `min-h-10 rounded-lg border px-2.5 py-2 text-sm ${
    active
      ? "border-accent-indigo bg-accent-indigo/10 text-fg-primary"
      : "border-border-faint text-fg-secondary hover:border-border-subtle"
  }`;
}

export default function DistributionExplorer() {
  const [activeType, setActiveType] = useState<DistributionType>("normal");
  const [params, setParams] = useState<DistributionParams>(INITIAL_PARAMS);
  const [view, setView] = useState<DistributionView>("density");
  const [sigmaWidth, setSigmaWidth] = useState<1 | 2 | 3>(1);
  const [customBounds, setCustomBounds] = useState<Partial<Record<DistributionType, BoundsDraft>>>(
    {}
  );

  const activeConfig = DISTRIBUTIONS.find(({ type }) => type === activeType)!;
  const defaults = getDefaultInterval(activeType, params, sigmaWidth);
  const manual = customBounds[activeType];
  const fields = manual ?? {
    min: formatDistributionNumber(defaults.min),
    max: formatDistributionNumber(defaults.max),
  };
  const lower = manual ? parseBound(manual.min) : defaults.min;
  const upper = manual ? parseBound(manual.max) : defaults.max;
  const finiteBounds = Number.isFinite(lower) && Number.isFinite(upper);
  const interval: Range | null = finiteBounds && lower <= upper ? { min: lower, max: upper } : null;
  const probability = interval && formatIntervalProbability(activeType, params, interval);
  const moments = getDistributionMoments(activeType, params);

  function updateParam<K extends keyof DistributionParams>(key: K, value: DistributionParams[K]) {
    setParams((previous) => updateDistributionParameter(previous, key, value));
  }

  function setBound(side: keyof BoundsDraft, value: string) {
    setCustomBounds((previous) => ({
      ...previous,
      [activeType]: { ...(previous[activeType] ?? fields), [side]: value },
    }));
  }

  function resetBounds() {
    setCustomBounds((previous) => ({ ...previous, [activeType]: undefined }));
  }

  return (
    <section
      aria-label="概率分布实验"
      className="distribution-explorer border-border-faint bg-bg-panel rounded-2xl border p-4 sm:p-6"
    >
      <div
        className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4"
        role="group"
        aria-label="选择分布"
      >
        {DISTRIBUTIONS.map((dist) => (
          <button
            key={dist.type}
            type="button"
            onClick={() => setActiveType(dist.type)}
            aria-pressed={activeType === dist.type}
            className={choiceClass(activeType === dist.type)}
            style={activeType === dist.type ? { borderColor: dist.color } : undefined}
          >
            {dist.label}
          </button>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="选择图形">
        {VIEWS.map((option) => (
          <button
            key={option.id}
            type="button"
            className={choiceClass(option.id === view)}
            aria-pressed={option.id === view}
            onClick={() => setView(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.56fr)]">
        <DistributionPlot activeType={activeType} params={params} view={view} interval={interval} />
        <div className="min-w-0 space-y-4">
          <DistributionControls
            activeType={activeType}
            params={params}
            color={activeConfig.color}
            updateParam={updateParam}
          />
          <fieldset className="border-border-faint rounded-xl border p-3">
            <legend className="text-fg-primary px-1 text-sm font-medium">区间概率</legend>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  ["min", "区间下限"],
                  ["max", "区间上限"],
                ] as const
              ).map(([side, label]) => (
                <label key={side} className="text-fg-secondary grid gap-1 text-xs">
                  {label}
                  <input
                    value={fields[side]}
                    onChange={(event) => setBound(side, event.currentTarget.value)}
                    type="text"
                    maxLength={40}
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={!interval}
                    className="bg-bg-elevated text-fg-primary border-border-faint min-h-10 min-w-0 rounded-lg border px-2 font-mono text-base"
                  />
                </label>
              ))}
            </div>
            {activeType === "normal" ? (
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="标准差区间">
                {SIGMA_WIDTHS.map((width) => (
                  <button
                    key={width}
                    type="button"
                    aria-pressed={!manual && width === sigmaWidth}
                    className={choiceClass(!manual && width === sigmaWidth)}
                    onClick={() => {
                      resetBounds();
                      setSigmaWidth(width);
                    }}
                  >
                    ±{width}σ
                  </button>
                ))}
              </div>
            ) : (
              manual && (
                <button
                  type="button"
                  className="text-fg-secondary mt-2 min-h-9 text-xs underline underline-offset-4"
                  onClick={resetBounds}
                >
                  恢复推荐区间
                </button>
              )
            )}
            <output
              className="border-border-faint mt-3 block border-t pt-3"
              aria-label="区间概率结果"
            >
              {probability === null ? (
                <span className="text-fg-primary text-sm">
                  {finiteBounds ? "下限须小于或等于上限。" : "请输入两个有限的区间端点。"}
                </span>
              ) : (
                <>
                  <span className="text-fg-muted block text-xs break-words">
                    P({fields.min} ≤ X ≤ {fields.max})
                  </span>
                  <strong
                    className="block font-mono text-2xl tabular-nums"
                    style={{ color: activeConfig.color }}
                  >
                    {probability}
                  </strong>
                </>
              )}
            </output>
            <p className="text-fg-muted mt-2 text-xs leading-relaxed">
              {activeType === "binomial"
                ? "区间包含两端的整数结果。可以把两端设为同一个整数。"
                : "连续分布在单点的概率为零。"}
            </p>
          </fieldset>
          <dl className="text-fg-secondary grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt>均值</dt>
              <dd className="text-fg-primary font-mono">{moments.mean.toFixed(3)}</dd>
            </div>
            <div>
              <dt>方差</dt>
              <dd className="text-fg-primary font-mono">{moments.variance.toFixed(3)}</dd>
            </div>
          </dl>
          <p className="text-fg-secondary border-border-faint rounded-lg border p-3 font-mono text-xs">
            {FORMULAS[activeType]}
          </p>
        </div>
      </div>

      <section className="border-border-faint mt-5 border-t pt-4">
        <h2 className="text-fg-primary mb-2 text-sm font-semibold">
          {activeConfig.label}可以描述什么？
        </h2>
        <ul className="text-fg-secondary grid gap-3 text-sm leading-relaxed md:grid-cols-3">
          {REAL_WORLD_EXAMPLES[activeType].map(({ title, description }) => (
            <li key={title} className="bg-bg-elevated rounded-lg p-3">
              <strong className="text-fg-primary block">{title}</strong>
              {description}
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
