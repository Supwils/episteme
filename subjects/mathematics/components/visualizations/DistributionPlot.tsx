"use client";

import { useId, useMemo } from "react";
import { DISTRIBUTIONS } from "./distribution-catalog";
import {
  distributionValue,
  formatDistributionNumber,
  getDistributionPoints,
  getDistributionRange,
  type DistributionParams,
  type DistributionType,
  type Range,
} from "./distribution-model";

export type DistributionView = "density" | "cumulative" | "comparison";

const WIDTH = 470;
const HEIGHT = 286;
const PADDING = { left: 60, right: 23, top: 28, bottom: 41 };
const PLOT_WIDTH = WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom;
const BASE = PADDING.top + PLOT_HEIGHT;
const AXIS_FRACTIONS = [0, 0.25, 0.5, 0.75, 1];
const DASHES = ["4 2", "7 3", "2 3", "10 3"];

function comparisonRange(params: DistributionParams): Range {
  const ranges = DISTRIBUTIONS.map(({ type }) => getDistributionRange(type, params));
  return {
    min: Math.min(...ranges.map((range) => range.min)),
    max: Math.max(...ranges.map((range) => range.max)),
  };
}

export function DistributionPlot({
  activeType,
  params,
  view,
  interval,
}: {
  activeType: DistributionType;
  params: DistributionParams;
  view: DistributionView;
  interval: Range | null;
}) {
  const clipId = useId();
  const activeConfig = DISTRIBUTIONS.find(({ type }) => type === activeType)!;
  const measure = view === "density" ? "density" : "cumulative";
  const series = useMemo(() => {
    const range =
      view === "comparison" ? comparisonRange(params) : getDistributionRange(activeType, params);
    const shown =
      view === "comparison"
        ? DISTRIBUTIONS
        : DISTRIBUTIONS.filter(({ type }) => type === activeType);
    return {
      range,
      values: shown.map((dist) => ({
        dist,
        points: getDistributionPoints(dist.type, params, range, 160, measure),
      })),
    };
  }, [activeType, measure, params, view]);

  const { range } = series;
  const { points } = series.values.find(({ dist }) => dist.type === activeType)!;
  const mass = view === "density" && activeType === "binomial";
  const yMaximum =
    measure === "cumulative" ? 1 : Math.max(...points.map((point) => point.y)) * 1.12;
  const toX = (x: number) =>
    PADDING.left + ((x - range.min) / (range.max - range.min)) * PLOT_WIDTH;
  const toY = (y: number) => BASE - (y / yMaximum) * PLOT_HEIGHT;
  const path = (values: typeof points) =>
    values
      .map(({ x, y }, i) => `${i === 0 ? "M" : "L"}${toX(x).toFixed(2)},${toY(y).toFixed(2)}`)
      .join(" ");
  const ticks = AXIS_FRACTIONS.map((fraction) => range.min + fraction * (range.max - range.min));
  const xTicks =
    activeType === "binomial" && view !== "comparison"
      ? [...new Set(ticks.map((value) => Math.round(value)))]
      : ticks;
  const inRange = (x: number) => x >= range.min && x <= range.max;
  const inInterval = (x: number) => interval !== null && x >= interval.min && x <= interval.max;
  const areaBounds = interval && {
    min: Math.max(range.min, interval.min),
    max: Math.min(range.max, interval.max),
  };
  const selectedArea =
    view === "density" && !mass && areaBounds && areaBounds.min < areaBounds.max
      ? getDistributionPoints(activeType, params, areaBounds, 220, "density")
      : [];
  const intervalMarkers = interval
    ? activeType === "binomial" && measure === "cumulative"
      ? [Math.ceil(interval.min) - 1, Math.floor(interval.max)]
      : [interval.min, interval.max]
    : [];
  const measureLabel =
    measure === "cumulative" ? "累计概率 F(x)" : mass ? "概率质量 P(X = x)" : "概率密度 f(x)";
  const figureLabel =
    view === "comparison"
      ? "四种分布在同一坐标上的累计概率"
      : `${activeConfig.label}的${measureLabel}图`;

  return (
    <figure className="min-w-0 self-start">
      <div className="bg-bg-elevated border-border-faint rounded-xl border">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="block w-full"
          role="img"
          aria-label={figureLabel}
        >
          <defs>
            <clipPath id={clipId}>
              <rect
                x={PADDING.left}
                y={PADDING.top - 4}
                width={PLOT_WIDTH}
                height={PLOT_HEIGHT + 4}
              />
            </clipPath>
          </defs>
          <g fontSize="13" fill="var(--color-fg-muted)" fontFamily="var(--font-mono)">
            <text x={PADDING.left} y="18">
              {measureLabel}
            </text>
            {AXIS_FRACTIONS.map((fraction) => {
              const y = toY(fraction * yMaximum);
              const label =
                measure === "cumulative"
                  ? `${fraction * 100}%`
                  : formatDistributionNumber(fraction * yMaximum);
              return (
                <g key={fraction}>
                  <line
                    x1={PADDING.left}
                    x2={WIDTH - PADDING.right}
                    y1={y}
                    y2={y}
                    stroke="var(--color-border-subtle)"
                  />
                  <text x={PADDING.left - 7} y={y + 4} textAnchor="end">
                    {label}
                  </text>
                </g>
              );
            })}
            {xTicks.map((value) => (
              <g key={value}>
                <line
                  x1={toX(value)}
                  x2={toX(value)}
                  y1={BASE}
                  y2={BASE + 5}
                  stroke="var(--color-fg-muted)"
                />
                <text x={toX(value)} y={BASE + 21} textAnchor="middle">
                  {formatDistributionNumber(value)}
                </text>
              </g>
            ))}
            <text x={WIDTH - PADDING.right} y={HEIGHT - 5} textAnchor="end">
              x
            </text>
          </g>
          <g clipPath={`url(#${clipId})`}>
            {selectedArea.length > 0 && areaBounds && (
              <path
                d={`${path(selectedArea)} L ${toX(areaBounds.max)},${BASE} L ${toX(areaBounds.min)},${BASE} Z`}
                fill={activeConfig.color}
                fillOpacity="0.32"
              />
            )}
            {mass &&
              points.map(({ x, y }) => {
                const width = (PLOT_WIDTH * 0.7) / (range.max - range.min);
                return (
                  <rect
                    key={x}
                    x={toX(x) - width / 2}
                    y={toY(y)}
                    width={width}
                    height={BASE - toY(y)}
                    fill={activeConfig.color}
                    fillOpacity={inInterval(x) ? 0.9 : 0.28}
                    stroke={activeConfig.color}
                    strokeWidth="0.65"
                  />
                );
              })}
            {!mass &&
              series.values.map(({ dist, points: distributionPoints }) => (
                <path
                  key={dist.type}
                  d={path(distributionPoints)}
                  fill="none"
                  stroke={dist.color}
                  data-distribution={dist.type}
                  strokeWidth={dist.type === activeType ? 2.7 : 1.8}
                  strokeDasharray={
                    dist.type === activeType ? undefined : DASHES[DISTRIBUTIONS.indexOf(dist)]
                  }
                  strokeLinejoin="round"
                />
              ))}
            {[...new Set(intervalMarkers)].filter(inRange).map((value) => {
              const y = toY(distributionValue(activeType, params, value, measure));
              return (
                <g key={value} stroke={activeConfig.color}>
                  <line
                    x1={toX(value)}
                    x2={toX(value)}
                    y1={y}
                    y2={BASE}
                    strokeWidth="1"
                    strokeDasharray="4 3"
                  />
                  {measure === "cumulative" && (
                    <>
                      <line
                        x1={PADDING.left}
                        x2={toX(value)}
                        y1={y}
                        y2={y}
                        strokeWidth="1"
                        strokeDasharray="4 3"
                      />
                      <circle cx={toX(value)} cy={y} r="4" fill={activeConfig.color} />
                    </>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </div>
      <figcaption className="text-fg-secondary mt-3 space-y-2 text-xs leading-relaxed">
        {view === "comparison" ? (
          <>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {DISTRIBUTIONS.map((dist) => (
                <span key={dist.type} className="flex items-center gap-1">
                  <svg width="24" height="8" aria-hidden="true">
                    <path
                      d="M0 4H24"
                      stroke={dist.color}
                      strokeWidth="2"
                      strokeDasharray={
                        dist.type === activeType ? undefined : DASHES[DISTRIBUTIONS.indexOf(dist)]
                      }
                    />
                  </svg>
                  {dist.label}
                </span>
              ))}
            </div>
            <p>四条曲线共用原始 x 值与 0–100% 的累计概率轴。</p>
          </>
        ) : measure === "cumulative" ? (
          <p>横坐标是阈值 x，曲线高度是 P(X ≤ x)。</p>
        ) : mass ? (
          <p>每根柱子的高度是该整数结果的概率，实色柱相加得到区间概率。</p>
        ) : (
          <p>填色部分是区间概率，对应曲线下的面积。</p>
        )}
        {interval && (interval.min < range.min || interval.max > range.max) && (
          <p>读数包含当前视窗以外的区间部分。</p>
        )}
      </figcaption>
    </figure>
  );
}
