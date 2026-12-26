"use client";

import { useId, useState, type MouseEvent } from "react";
import {
  GDP_FIRST_YEAR,
  GDP_LAST_YEAR,
  GDP_MILLIONS_USD,
  GDP_SOURCE_URL,
  type GdpCountryCode,
} from "@/subjects/economics/lib/gdp-world-bank";
import "./lab-controls.css";

const COUNTRIES = [
  { code: "USA", name: "美国", color: "#3b82f6" },
  { code: "CHN", name: "中国", color: "#ef4444" },
  { code: "JPN", name: "日本", color: "#10b981" },
  { code: "DEU", name: "德国", color: "#f59e0b" },
  { code: "IND", name: "印度", color: "#8b5cf6" },
] as const;

const NBER_SOURCE_URL =
  "https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions";
const US_RECESSIONS = [
  [1960, 5, 1961, 2],
  [1970, 1, 1970, 11],
  [1973, 12, 1975, 3],
  [1980, 2, 1980, 7],
  [1981, 8, 1982, 11],
  [1990, 8, 1991, 3],
  [2001, 4, 2001, 11],
  [2008, 1, 2009, 6],
  [2020, 3, 2020, 4],
] as const;

const WIDTH = 800;
const HEIGHT = 400;
const PLOT = { left: 58, right: 770, top: 27, bottom: 352 };
const MILLIONS_PER_TRILLION = 1_000_000;
const MILLIONS_PER_HUNDRED_MILLION = 100;
const LOG_MIN = 0.03;
const LOG_TICKS = [0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 40];
const YEAR_TICKS = [1960, 1970, 1980, 1990, 2000, 2010, 2020, GDP_LAST_YEAR];

function yearToX(year: number): number {
  return (
    PLOT.left +
    ((year - GDP_FIRST_YEAR) / (GDP_LAST_YEAR - GDP_FIRST_YEAR)) * (PLOT.right - PLOT.left)
  );
}

function valueToY(trillions: number, max: number, logScale: boolean): number {
  const ratio = logScale
    ? Math.log(trillions / LOG_MIN) / Math.log(max / LOG_MIN)
    : trillions / max;
  return PLOT.bottom - ratio * (PLOT.bottom - PLOT.top);
}

function formatGdp(millions: number): string {
  if (millions >= MILLIONS_PER_TRILLION) {
    return `${(millions / MILLIONS_PER_TRILLION).toFixed(2)} 万亿美元`;
  }
  return `${(millions / MILLIONS_PER_HUNDRED_MILLION).toLocaleString("zh-CN", {
    maximumFractionDigits: 1,
  })} 亿美元`;
}

function yearAtPointer(event: MouseEvent<SVGSVGElement>): number | null {
  const matrix = event.currentTarget.getScreenCTM();
  if (!matrix) return null;
  const { x, y } = matrix.inverse().transformPoint({ x: event.clientX, y: event.clientY });
  if (x < PLOT.left || x > PLOT.right || y < PLOT.top || y > PLOT.bottom) return null;
  return Math.round(
    GDP_FIRST_YEAR + ((x - PLOT.left) / (PLOT.right - PLOT.left)) * (GDP_LAST_YEAR - GDP_FIRST_YEAR)
  );
}

export function GDPChart() {
  const [active, setActive] = useState<Set<GdpCountryCode>>(() => new Set(["USA", "CHN", "JPN"]));
  const [logScale, setLogScale] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number>(GDP_LAST_YEAR);
  const [previewYear, setPreviewYear] = useState<number | null>(null);
  const baseId = useId();
  const plotId = `${baseId}-plot`;
  const yearId = `${baseId}-year`;
  const detailsId = `${baseId}-details`;
  const year = previewYear ?? selectedYear;
  const displayed = COUNTRIES.filter(({ code }) => active.has(code));
  const maxGdp =
    Math.max(...displayed.flatMap(({ code }) => GDP_MILLIONS_USD[code])) / MILLIONS_PER_TRILLION;
  const maxY = maxGdp * 1.12;
  const linearStep = maxY > 12 ? 5 : maxY > 6 ? 2 : 1;
  const yTicks = logScale
    ? LOG_TICKS.filter((tick) => tick <= maxY)
    : Array.from({ length: Math.floor(maxY / linearStep) + 1 }, (_, index) => index * linearStep);

  function toggleCountry(code: GdpCountryCode) {
    setActive((previous) => {
      if (previous.size === 1 && previous.has(code)) return previous;
      const next = new Set(previous);
      if (!next.delete(code)) next.add(code);
      return next;
    });
  }

  return (
    <div className="chart-container">
      <h3 className="font-display text-fg-primary mb-2 text-lg font-semibold">
        主要经济体 GDP 对比（{GDP_FIRST_YEAR}–{GDP_LAST_YEAR}）
      </h3>
      <p id={detailsId} className="text-fg-secondary mb-4 text-sm">
        按当年美元计价的名义 GDP。用下方滑杆查看某一年的数值。
      </p>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {COUNTRIES.map(({ code, name, color }) => (
          <button
            key={code}
            type="button"
            aria-pressed={active.has(code)}
            disabled={active.size === 1 && active.has(code)}
            onClick={() => toggleCountry(code)}
            className="border-border-faint text-fg-muted aria-pressed:text-fg-primary aria-pressed:bg-bg-elevated focus-visible:outline-accent-gold rounded-full border px-3 py-1 text-xs focus-visible:outline-2"
            style={active.has(code) ? { borderColor: color } : undefined}
          >
            <span
              className="mr-1.5 inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            {name}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={logScale}
          onClick={() => setLogScale((value) => !value)}
          className="sim-button aria-pressed:border-accent-gold ml-auto"
        >
          对数刻度
        </button>
      </div>

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-auto w-full"
        role="img"
        aria-label="主要经济体 GDP 对比折线图"
        aria-describedby={detailsId}
        onMouseMove={(event) => setPreviewYear(yearAtPointer(event))}
        onMouseLeave={() => setPreviewYear(null)}
        onClick={(event) => {
          const clickedYear = yearAtPointer(event);
          if (clickedYear !== null) setSelectedYear(clickedYear);
        }}
      >
        <defs>
          <clipPath id={plotId}>
            <rect
              x={PLOT.left}
              y={PLOT.top}
              width={PLOT.right - PLOT.left}
              height={PLOT.bottom - PLOT.top}
            />
          </clipPath>
        </defs>
        {US_RECESSIONS.map(([startYear, startMonth, endYear, endMonth]) => {
          const start = yearToX(startYear + (startMonth - 1) / 12);
          const end = yearToX(endYear + endMonth / 12);
          return (
            <rect
              key={start}
              x={start}
              y={PLOT.top}
              width={end - start}
              height={PLOT.bottom - PLOT.top}
              fill="var(--color-fg-muted)"
              opacity={0.13}
            >
              {/* One string: React's server renderer drops a <title> with several children. */}
              <title>{`美国衰退期 ${startYear} 年 ${startMonth} 月至 ${endYear} 年 ${endMonth} 月`}</title>
            </rect>
          );
        })}
        {yTicks.map((tick) => {
          const y = valueToY(tick, maxY, logScale);
          return (
            <g key={tick}>
              <line x1={PLOT.left} y1={y} x2={PLOT.right} y2={y} className="stroke-border-faint" />
              <text
                x={PLOT.left - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-fg-muted font-mono text-sm"
              >
                {tick}
              </text>
            </g>
          );
        })}
        {YEAR_TICKS.map((tick) => {
          const x = yearToX(tick);
          return (
            <g key={tick}>
              <line x1={x} y1={PLOT.top} x2={x} y2={PLOT.bottom} className="stroke-border-faint" />
              <text
                x={x}
                y={PLOT.bottom + 20}
                textAnchor="middle"
                className="fill-fg-muted font-mono text-sm"
              >
                {tick}
              </text>
            </g>
          );
        })}
        <text x={PLOT.left} y={18} className="fill-fg-muted text-sm">
          万亿美元
        </text>
        <g clipPath={`url(#${plotId})`}>
          {displayed.map(({ code, color }) => {
            const points = GDP_MILLIONS_USD[code].map((value, index) => {
              const x = yearToX(GDP_FIRST_YEAR + index).toFixed(1);
              const y = valueToY(value / MILLIONS_PER_TRILLION, maxY, logScale).toFixed(1);
              return `${x},${y}`;
            });
            return (
              <polyline
                key={code}
                points={points.join(" ")}
                fill="none"
                stroke={color}
                strokeWidth={2.5}
                strokeLinejoin="round"
              />
            );
          })}
        </g>
        <line
          x1={yearToX(year)}
          y1={PLOT.top}
          x2={yearToX(year)}
          y2={PLOT.bottom}
          className="stroke-accent-gold"
          strokeDasharray="4 3"
        />
        {displayed.map(({ code, color }) => {
          const value = GDP_MILLIONS_USD[code][year - GDP_FIRST_YEAR];
          return value === undefined ? null : (
            <circle
              key={code}
              cx={yearToX(year)}
              cy={valueToY(value / MILLIONS_PER_TRILLION, maxY, logScale)}
              r={4}
              fill={color}
            />
          );
        })}
      </svg>

      <label htmlFor={yearId} className="data-label">
        对比年份
      </label>
      <input
        id={yearId}
        type="range"
        min={GDP_FIRST_YEAR}
        max={GDP_LAST_YEAR}
        value={selectedYear}
        aria-valuetext={`${selectedYear} 年`}
        onChange={(event) => {
          setPreviewYear(null);
          setSelectedYear(Number(event.target.value));
        }}
        className="sim-slider"
      />
      <table className="text-fg-secondary mt-3 w-full text-sm tabular-nums">
        <caption className="text-fg-primary mb-1 text-left">{year} 年名义 GDP</caption>
        <thead>
          <tr className="border-border-faint border-b">
            <th scope="col" className="py-1 text-left font-normal">
              经济体
            </th>
            <th scope="col" className="py-1 text-right font-normal">
              当年美元
            </th>
          </tr>
        </thead>
        <tbody>
          {displayed.map(({ code, name }) => {
            const value = GDP_MILLIONS_USD[code][year - GDP_FIRST_YEAR];
            return (
              <tr key={code} className="border-border-faint border-b">
                <th scope="row" className="py-1 text-left font-normal">
                  {name}
                </th>
                <td className="py-1 text-right">{value === undefined ? "—" : formatGdp(value)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="text-fg-muted mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
        <a href={GDP_SOURCE_URL} className="underline">
          世界银行名义 GDP
        </a>
        <a href={NBER_SOURCE_URL} className="underline">
          图中底色为美国衰退期（NBER）
        </a>
      </p>
    </div>
  );
}
