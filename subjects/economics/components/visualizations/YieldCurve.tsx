"use client";

import { useId, useState } from "react";

type CurveShape = "normal" | "inverted" | "flat";

interface YieldPoint {
  label: string;
  months: number;
  normal: number;
  inverted: number;
  flat: number;
}

const TWO_YEAR: YieldPoint = { label: "2Y", months: 24, normal: 4.0, inverted: 4.8, flat: 4.0 };
const TEN_YEAR: YieldPoint = { label: "10Y", months: 120, normal: 4.4, inverted: 3.8, flat: 4.0 };

const YIELD_DATA: YieldPoint[] = [
  { label: "3M", months: 3, normal: 3.5, inverted: 5.3, flat: 4.0 },
  { label: "6M", months: 6, normal: 3.6, inverted: 5.1, flat: 4.0 },
  { label: "1Y", months: 12, normal: 3.8, inverted: 4.9, flat: 4.0 },
  TWO_YEAR,
  { label: "5Y", months: 60, normal: 4.2, inverted: 4.2, flat: 4.0 },
  TEN_YEAR,
  { label: "30Y", months: 360, normal: 4.6, inverted: 3.9, flat: 4.0 },
];

const SHAPE_CONFIG: Record<
  CurveShape,
  { color: string; label: string; description: string; historical: string }
> = {
  normal: {
    color: "#6bae8a",
    label: "正常曲线",
    description:
      "较长期限的收益率高于较短期限。投资者对未来短期利率的预期，以及持有长期债券所要求的期限溢价，都能影响这段斜率。",
    historical: "2004 年 7 月 1 日，美国国债 10 年期收益率比 2 年期高 1.93 个百分点。",
  },
  inverted: {
    color: "#d85a5a",
    label: "倒挂曲线",
    description:
      "较短期限的收益率高于较长期限。市场对降息的预期和期限溢价的变化都可能造成倒挂。倒挂常用于估计衰退风险，判断还会随所选期限和模型而变。",
    historical: "2006 年 7 月 10 日，美国国债 10 年期收益率比 2 年期低 0.04 个百分点。",
  },
  flat: {
    color: "#e8a840",
    label: "平坦曲线",
    description: "不同期限的收益率比较接近。比较某一段是否平坦时，需要先说明选的是哪些期限。",
    historical: "2019 年 8 月 26 日，美国国债 10 年期与 2 年期收益率之差为 0.00 个百分点。",
  },
};

const SVG_W = 600;
const SVG_H = 400;
const PAD_L = 55;
const PAD_R = 30;
const PAD_T = 30;
const PAD_B = 50;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;
const Y_MIN = 3.2;
const Y_MAX = 5.8;
const Y_STEP = 0.4;

function toX(months: number): number {
  const logMin = Math.log(3);
  const logMax = Math.log(360);
  const logVal = Math.log(Math.max(months, 3));
  return PAD_L + ((logVal - logMin) / (logMax - logMin)) * PLOT_W;
}

function toY(yieldPct: number): number {
  return PAD_T + PLOT_H - ((yieldPct - Y_MIN) / (Y_MAX - Y_MIN)) * PLOT_H;
}

function buildPathD(shape: CurveShape): string {
  const points = YIELD_DATA.map((d) => ({
    x: toX(d.months),
    y: toY(d[shape]),
  }));
  const first = points[0]!;
  let path = `M ${first.x} ${first.y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1]!;
    const curr = points[i]!;
    const cpx1 = prev.x + (curr.x - prev.x) * 0.45;
    const cpx2 = prev.x + (curr.x - prev.x) * 0.55;
    path += ` C ${cpx1} ${prev.y} ${cpx2} ${curr.y} ${curr.x} ${curr.y}`;
  }
  return path;
}

function buildAreaD(pathD: string): string {
  const lastPoint = YIELD_DATA[YIELD_DATA.length - 1]!;
  const firstPoint = YIELD_DATA[0]!;
  const lastX = toX(lastPoint.months);
  const firstX = toX(firstPoint.months);
  const baseY = PAD_T + PLOT_H;
  return `${pathD} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
}

function yTicks(): number[] {
  const ticks: number[] = [];
  for (let v = Y_MIN; v <= Y_MAX + 0.01; v += Y_STEP) {
    ticks.push(Math.round(v * 10) / 10);
  }
  return ticks;
}

export function YieldCurve() {
  const [shape, setShape] = useState<CurveShape>("normal");
  const baseId = useId();
  const areaId = `${baseId}-area`;
  const glowId = `${baseId}-glow`;
  const spreadId = `${baseId}-spread`;
  const config = SHAPE_CONFIG[shape];
  const pathD = buildPathD(shape);
  const areaD = buildAreaD(pathD);
  const spread = TEN_YEAR[shape] - TWO_YEAR[shape];
  const spreadSign = spread < 0 ? "−" : spread > 0 ? "+" : "";

  return (
    <div className="chart-container">
      <h3 className="font-display text-fg-primary mb-4 text-lg font-semibold">
        收益率曲线（Yield Curve）
      </h3>

      <div className="mb-4 flex flex-wrap gap-2">
        {(["normal", "inverted", "flat"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setShape(s)}
            aria-pressed={shape === s}
            className={`sim-button ${shape === s ? "!border-accent-gold/60 !bg-accent-gold/20" : ""}`}
          >
            {SHAPE_CONFIG[s].label}
          </button>
        ))}
      </div>

      <p className="text-fg-muted mb-2 text-xs">各期限收益率为示意值。</p>
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        className="w-full"
        style={{ maxWidth: 600 }}
        role="img"
        aria-label={`收益率曲线图：当前为${config.label}`}
        aria-describedby={spreadId}
      >
        <defs>
          <linearGradient id={areaId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={config.color} stopOpacity="0.18" />
            <stop offset="100%" stopColor={config.color} stopOpacity="0.01" />
          </linearGradient>
          <filter id={glowId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {yTicks().map((v) => {
          const y = toY(v);
          return (
            <g key={v}>
              <line
                x1={PAD_L}
                y1={y}
                x2={PAD_L + PLOT_W}
                y2={y}
                stroke="rgba(200,164,90,0.07)"
                strokeWidth={1}
              />
              <text
                x={PAD_L - 8}
                y={y + 3.5}
                textAnchor="end"
                fill="var(--color-fg-muted)"
                fontSize={10}
                fontFamily="var(--font-mono)"
              >
                {v.toFixed(1)}%
              </text>
            </g>
          );
        })}

        <line
          x1={PAD_L}
          y1={PAD_T + PLOT_H}
          x2={PAD_L + PLOT_W}
          y2={PAD_T + PLOT_H}
          stroke="rgba(200,164,90,0.2)"
          strokeWidth={1}
        />
        <line
          x1={PAD_L}
          y1={PAD_T}
          x2={PAD_L}
          y2={PAD_T + PLOT_H}
          stroke="rgba(200,164,90,0.2)"
          strokeWidth={1}
        />

        {YIELD_DATA.map((d) => {
          const x = toX(d.months);
          return (
            <g key={d.label}>
              <line
                x1={x}
                y1={PAD_T}
                x2={x}
                y2={PAD_T + PLOT_H}
                stroke="rgba(200,164,90,0.04)"
                strokeWidth={1}
              />
              <text
                x={x}
                y={PAD_T + PLOT_H + 18}
                textAnchor="middle"
                fill="var(--color-fg-muted)"
                fontSize={10}
                fontFamily="var(--font-mono)"
              >
                {d.label}
              </text>
            </g>
          );
        })}

        <text
          x={PAD_L + PLOT_W / 2}
          y={SVG_H - 5}
          textAnchor="middle"
          fill="var(--color-fg-muted)"
          fontSize={10}
          fontFamily="var(--font-mono)"
          letterSpacing="0.08em"
        >
          MATURITY
        </text>
        <text
          x={12}
          y={PAD_T + PLOT_H / 2}
          textAnchor="middle"
          fill="var(--color-fg-muted)"
          fontSize={10}
          fontFamily="var(--font-mono)"
          letterSpacing="0.08em"
          transform={`rotate(-90, 12, ${PAD_T + PLOT_H / 2})`}
        >
          YIELD %
        </text>

        <path d={areaD} fill={`url(#${areaId})`} />
        <path
          d={pathD}
          fill="none"
          stroke={config.color}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${glowId})`}
        />

        {YIELD_DATA.map((d) => {
          const x = toX(d.months);
          const y = toY(d[shape]);
          return (
            <g key={`dot-${d.label}`}>
              <circle cx={x} cy={y} r={4} fill={config.color} opacity={0.9} />
              <circle cx={x} cy={y} r={7} fill={config.color} opacity={0.15} />
              <text
                x={x}
                y={y - 12}
                textAnchor="middle"
                fill={config.color}
                fontSize={10}
                fontFamily="var(--font-mono)"
                fontWeight={600}
              >
                {d[shape].toFixed(1)}
              </text>
            </g>
          );
        })}
      </svg>

      <div
        className="mt-4 rounded-lg border p-4"
        style={{
          borderColor: `${config.color}30`,
          background: `linear-gradient(90deg, ${config.color}08 0%, transparent 60%)`,
        }}
      >
        <div className="mb-2 flex items-center gap-2">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: config.color }}
          />
          <span
            className="font-mono text-xs tracking-wider uppercase"
            style={{ color: config.color }}
          >
            {config.label}
          </span>
        </div>
        <p className="text-fg-secondary mb-3 text-sm leading-relaxed">{config.description}</p>
        <div className="border-border-faint border-t pt-3">
          <p className="text-fg-muted text-xs leading-relaxed">
            <span className="text-accent-gold font-mono text-[10px] tracking-wider uppercase">
              历史案例：
            </span>
            {config.historical}{" "}
            <a
              className="text-accent-gold underline"
              href="https://fred.stlouisfed.org/series/T10Y2Y"
            >
              FRED 利差序列
            </a>
          </p>
        </div>
      </div>

      <p id={spreadId} role="status" className="text-fg-secondary mt-4 text-sm">
        10 年期减 2 年期：{spreadSign}
        {Math.abs(spread).toFixed(2)} 个百分点
      </p>
      <table className="border-border-faint mt-2 w-full border-collapse text-sm tabular-nums">
        <caption className="text-fg-muted pb-2 text-left text-xs">各期限收益率示意值</caption>
        <thead className="text-fg-muted">
          <tr className="border-border-faint border-b">
            <th scope="col" className="px-2 py-1 text-left font-normal">
              期限
            </th>
            <th scope="col" className="px-2 py-1 text-right font-normal">
              收益率
            </th>
          </tr>
        </thead>
        <tbody>
          {YIELD_DATA.map((point) => (
            <tr key={point.label} className="border-border-faint border-b">
              <th scope="row" className="text-fg-secondary px-2 py-1 text-left font-normal">
                {point.months < 12 ? `${point.months} 个月` : `${point.months / 12} 年`}
              </th>
              <td className="text-fg-primary px-2 py-1 text-right">{point[shape].toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
