"use client";

import { useId, useState, useMemo, type ReactNode } from "react";
import {
  createLorenzCurvePoints,
  getLorenzIncomeShare,
} from "@/subjects/economics/lib/lorenz-model";
import "./lab-controls.css";

interface CountryData {
  name: string;
  year: number;
  gini: number;
  color: string;
}

const DEFAULT_COUNTRY: CountryData = { name: "美国", year: 2024, gini: 0.418, color: "#c8a45a" };
const COUNTRIES: CountryData[] = [
  { name: "瑞典", year: 2023, gini: 0.293, color: "#6bae8a" },
  { name: "德国", year: 2022, gini: 0.337, color: "#5a9ad8" },
  DEFAULT_COUNTRY,
  { name: "巴西", year: 2024, gini: 0.503, color: "#d47850" },
  { name: "南非", year: 2022, gini: 0.541, color: "#d85a5a" },
];

const SVG_SIZE = 500;
const PAD = 60;
const PLOT = SVG_SIZE - PAD * 2;

function toSvgX(v: number): number {
  return PAD + v * PLOT;
}

function toSvgY(v: number): number {
  return PAD + PLOT - v * PLOT;
}

function buildPath(points: { x: number; y: number }[]): string {
  return points
    .map(
      (point, i) =>
        `${i === 0 ? "M" : "L"}${toSvgX(point.x).toFixed(1)},${toSvgY(point.y).toFixed(1)}`
    )
    .join(" ");
}

function lerpColor(gini: number): string {
  const t = Math.min(1, Math.max(0, (gini - 0.1) / 0.7));
  const r = Math.round(59 + t * (239 - 59));
  const g = Math.round(130 + t * (68 - 130));
  const b = Math.round(246 + t * (68 - 246));
  return `rgb(${r},${g},${b})`;
}

export function LorenzCurve() {
  const [gini, setGini] = useState(DEFAULT_COUNTRY.gini);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(DEFAULT_COUNTRY.name);
  const baseId = useId();
  const areaId = `${baseId}-area`;
  const sliderId = `${baseId}-gini`;

  const curveColor = useMemo(() => lerpColor(gini), [gini]);
  const curvePath = useMemo(() => buildPath(createLorenzCurvePoints(gini)), [gini]);

  const selectCountry = (c: CountryData) => {
    setSelectedCountry(c.name);
    setGini(c.gini);
  };

  const gridLines = useMemo(() => {
    const lines: ReactNode[] = [];
    for (let i = 1; i <= 4; i++) {
      const v = i / 4;
      lines.push(
        <line
          key={`h-${i}`}
          x1={PAD}
          y1={toSvgY(v)}
          x2={PAD + PLOT}
          y2={toSvgY(v)}
          stroke="rgba(200,164,90,0.06)"
          strokeWidth={1}
        />,
        <line
          key={`v-${i}`}
          x1={toSvgX(v)}
          y1={PAD}
          x2={toSvgX(v)}
          y2={PAD + PLOT}
          stroke="rgba(200,164,90,0.06)"
          strokeWidth={1}
        />
      );
    }
    return lines;
  }, []);

  const countryPoints = useMemo(
    () =>
      COUNTRIES.map((c) => {
        return { ...c, midX: toSvgX(0.5), midY: toSvgY(getLorenzIncomeShare(0.5, c.gini)) };
      }),
    []
  );

  return (
    <div className="chart-container">
      <div className="relative z-10">
        <div className="mb-4 flex items-baseline justify-between">
          <h3 className="font-display text-fg-primary text-lg font-semibold">
            洛伦兹曲线与基尼系数
          </h3>
          <div className="flex items-baseline gap-2">
            <span
              className="font-display text-[2.4rem] leading-none font-bold"
              style={{ color: curveColor }}
            >
              {gini.toFixed(3)}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
          className="w-full"
          style={{ maxWidth: 500 }}
          role="img"
          aria-label={`洛伦兹曲线图，基尼系数 ${gini.toFixed(3)}`}
        >
          <defs>
            <linearGradient id={areaId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={curveColor} stopOpacity={0.15} />
              <stop offset="100%" stopColor={curveColor} stopOpacity={0.03} />
            </linearGradient>
          </defs>

          {gridLines}

          <line
            x1={PAD}
            y1={PAD + PLOT}
            x2={PAD + PLOT}
            y2={PAD}
            stroke="rgba(200,164,90,0.2)"
            strokeWidth={1}
            strokeDasharray="6 4"
          />

          <path d={`${curvePath} Z`} fill={`url(#${areaId})`} />

          <path
            d={curvePath}
            fill="none"
            stroke={curveColor}
            strokeWidth={2.5}
            strokeLinecap="round"
          />

          {countryPoints.map((c) => (
            <g key={c.name}>
              <circle
                cx={c.midX}
                cy={c.midY}
                r={selectedCountry === c.name ? 6 : 4}
                fill={c.color}
                stroke={selectedCountry === c.name ? "#f0ece4" : "transparent"}
                strokeWidth={2}
                className="cursor-pointer transition-all"
                onClick={() => selectCountry(c)}
              />
              <text
                x={c.midX + 8}
                y={c.midY - 8}
                fill={c.color}
                fontSize={11}
                fontFamily="var(--font-mono)"
                className="pointer-events-none"
              >
                {c.name}
              </text>
            </g>
          ))}

          <line
            x1={PAD}
            y1={PAD + PLOT}
            x2={PAD + PLOT}
            y2={PAD + PLOT}
            stroke="rgba(200,164,90,0.3)"
            strokeWidth={1.5}
          />
          <line
            x1={PAD}
            y1={PAD}
            x2={PAD}
            y2={PAD + PLOT}
            stroke="rgba(200,164,90,0.3)"
            strokeWidth={1.5}
          />

          {[0, 0.25, 0.5, 0.75, 1].map((v) => (
            <text
              key={`xl-${v}`}
              x={toSvgX(v)}
              y={PAD + PLOT + 20}
              textAnchor="middle"
              fill="var(--color-fg-muted)"
              fontSize={10}
              fontFamily="var(--font-mono)"
            >
              {(v * 100).toFixed(0)}%
            </text>
          ))}
          {[0, 0.25, 0.5, 0.75, 1].map((v) => (
            <text
              key={`yl-${v}`}
              x={PAD - 10}
              y={toSvgY(v) + 4}
              textAnchor="end"
              fill="var(--color-fg-muted)"
              fontSize={10}
              fontFamily="var(--font-mono)"
            >
              {(v * 100).toFixed(0)}%
            </text>
          ))}

          <text
            x={PAD + PLOT / 2}
            y={PAD + PLOT + 44}
            textAnchor="middle"
            fill="var(--color-fg-muted)"
            fontSize={12}
            fontFamily="var(--font-sans)"
          >
            累计人口百分比
          </text>
          <text
            x={16}
            y={PAD + PLOT / 2}
            textAnchor="middle"
            fill="var(--color-fg-muted)"
            fontSize={12}
            fontFamily="var(--font-sans)"
            transform={`rotate(-90,16,${PAD + PLOT / 2})`}
          >
            累计收入百分比
          </text>
        </svg>

        <p className="text-fg-secondary text-sm">
          基尼系数等于曲线与平等虚线之间的面积除以平等虚线下的面积。
        </p>
        <div className="mt-4">
          <label htmlFor={sliderId} className="data-label block">
            基尼系数
          </label>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={gini}
            aria-valuetext={gini.toFixed(3)}
            onChange={(e) => {
              setGini(Number(e.target.value));
              setSelectedCountry(null);
            }}
            className="sim-slider"
          />
          <div className="text-fg-disabled mt-1 flex justify-between text-xs">
            <span>0 (完全平等)</span>
            <span>1 (完全不平等)</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {COUNTRIES.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => selectCountry(c)}
              aria-pressed={selectedCountry === c.name}
              className={`sim-button ${selectedCountry === c.name ? "!border-opacity-60" : ""}`}
              style={
                selectedCountry === c.name
                  ? { borderColor: c.color, color: c.color, backgroundColor: `${c.color}15` }
                  : undefined
              }
            >
              {c.name} {c.year}
              <span className="ml-1 opacity-70">{c.gini.toFixed(3)}</span>
            </button>
          ))}
        </div>

        <div className="border-border-faint mt-4 border-t pt-3">
          <p className="text-fg-muted text-xs leading-relaxed">
            国家示例取自各年份调查。图中以相应的基尼系数绘制模型曲线。实际分布可有不同形状，调查口径也可能按收入或消费支出统计。{" "}
            <a
              className="text-accent-gold underline"
              href="https://data.worldbank.org/indicator/SI.POV.GINI?locations=SE-DE-US-BR-ZA"
            >
              世界银行基尼指数
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
