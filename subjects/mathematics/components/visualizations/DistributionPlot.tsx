"use client";
import { useMemo, useCallback } from "react";
import { DISTRIBUTIONS } from "./distribution-catalog";
import {
  normalPDF,
  uniformPDF,
  exponentialPDF,
  binomialPMF,
  normalCDF,
  getDistributionRange,
  getDistributionPoints,
  type DistributionType,
  type DistributionParams,
} from "./distribution-model";

const SVG_WIDTH = 800;
const SVG_HEIGHT = 360;
const PADDING = { top: 20, right: 30, bottom: 45, left: 55 };
const PLOT_W = SVG_WIDTH - PADDING.left - PADDING.right;
const PLOT_H = SVG_HEIGHT - PADDING.top - PADDING.bottom;

export function DistributionPlot({
  activeType,
  params,
  color,
  showComparison,
  sigmaRegion,
  setSigmaRegion,
}: {
  activeType: DistributionType;
  params: DistributionParams;
  color: string;
  showComparison: boolean;
  sigmaRegion: 1 | 2 | 3;
  setSigmaRegion: (region: 1 | 2 | 3) => void;
}) {
  const range = useMemo(() => getDistributionRange(activeType, params), [activeType, params]);
  const points = useMemo(
    () => getDistributionPoints(activeType, params, range, 200),
    [activeType, params, range]
  );

  const maxY = useMemo(() => {
    const peak = Math.max(...points.map((p) => p.y));
    return peak * 1.15 || 1;
  }, [points]);

  const toSvgX = useCallback(
    (x: number) => PADDING.left + ((x - range.min) / (range.max - range.min)) * PLOT_W,
    [range]
  );
  const toSvgY = useCallback((y: number) => PADDING.top + PLOT_H - (y / maxY) * PLOT_H, [maxY]);

  const pathD = useMemo(() => {
    if (activeType === "binomial") {
      return points
        .map((p, i) => {
          const cx = toSvgX(p.x);
          const cy = toSvgY(p.y);
          const barW = Math.max(2, (PLOT_W / (points.length + 1)) * 0.7);
          return `M${cx - barW / 2},${toSvgY(0)} L${cx - barW / 2},${cy} L${cx + barW / 2},${cy} L${cx + barW / 2},${toSvgY(0)}Z`;
        })
        .join(" ");
    }
    return points.map((p, i) => `${i === 0 ? "M" : "L"}${toSvgX(p.x)},${toSvgY(p.y)}`).join(" ");
  }, [points, toSvgX, toSvgY, activeType]);

  const areaD = useMemo(() => {
    if (activeType === "binomial") return "";
    const baseY = toSvgY(0);
    return `${pathD} L${toSvgX(range.max)},${baseY} L${toSvgX(range.min)},${baseY}Z`;
  }, [pathD, range, toSvgX, toSvgY, activeType]);

  const sigmaShading = useMemo(() => {
    if (activeType !== "normal") return null;
    const { mu, sigma } = params;
    const regions: {
      from: number;
      to: number;
      label: string;
      probability: number;
      opacity: number;
    }[] = [];

    if (sigmaRegion >= 1) {
      const p1 = normalCDF(mu + sigma, mu, sigma) - normalCDF(mu - sigma, mu, sigma);
      regions.push({
        from: mu - sigma,
        to: mu + sigma,
        label: "1σ",
        probability: p1,
        opacity: 0.25,
      });
    }
    if (sigmaRegion >= 2) {
      const p2 = normalCDF(mu + 2 * sigma, mu, sigma) - normalCDF(mu - 2 * sigma, mu, sigma);
      regions.push({
        from: mu - 2 * sigma,
        to: mu + 2 * sigma,
        label: "2σ",
        probability: p2,
        opacity: 0.15,
      });
    }
    if (sigmaRegion >= 3) {
      const p3 = normalCDF(mu + 3 * sigma, mu, sigma) - normalCDF(mu - 3 * sigma, mu, sigma);
      regions.push({
        from: mu - 3 * sigma,
        to: mu + 3 * sigma,
        label: "3σ",
        probability: p3,
        opacity: 0.08,
      });
    }
    return regions;
  }, [activeType, params, sigmaRegion]);

  return (
    <div className="min-w-0 flex-1">
      <svg viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`} className="w-full" style={{ maxHeight: 400 }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
          {sigmaShading?.map((r, i) => (
            <linearGradient key={i} id={`sigmaGrad${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={r.opacity} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={r.opacity * 0.3} />
            </linearGradient>
          ))}
        </defs>

        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
          const y = PADDING.top + PLOT_H * (1 - frac);
          return (
            <g key={frac}>
              <line
                x1={PADDING.left}
                y1={y}
                x2={PADDING.left + PLOT_W}
                y2={y}
                stroke="rgba(99,102,241,0.06)"
                strokeWidth="1"
              />
              <text
                x={PADDING.left - 8}
                y={y + 4}
                fill="var(--color-fg-muted)"
                fontSize="10"
                fontFamily="var(--font-mono)"
                textAnchor="end"
              >
                {(maxY * frac).toFixed(2)}
              </text>
            </g>
          );
        })}

        {/* X-axis labels */}
        {Array.from({ length: 7 }, (_, i) => {
          const x = range.min + (i / 6) * (range.max - range.min);
          const svgX = toSvgX(x);
          return (
            <g key={i}>
              <line
                x1={svgX}
                y1={PADDING.top}
                x2={svgX}
                y2={PADDING.top + PLOT_H}
                stroke="rgba(99,102,241,0.04)"
                strokeWidth="1"
              />
              <text
                x={svgX}
                y={PADDING.top + PLOT_H + 20}
                fill="var(--color-fg-muted)"
                fontSize="10"
                fontFamily="var(--font-mono)"
                textAnchor="middle"
              >
                {activeType === "binomial" ? Math.round(x) : x.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* Axis labels */}
        <text
          x={PADDING.left + PLOT_W / 2}
          y={SVG_HEIGHT - 4}
          fill="var(--color-fg-muted)"
          fontSize="11"
          fontFamily="var(--font-mono)"
          textAnchor="middle"
          letterSpacing="0.1em"
        >
          x
        </text>
        <text
          x={12}
          y={PADDING.top + PLOT_H / 2}
          fill="var(--color-fg-muted)"
          fontSize="11"
          fontFamily="var(--font-mono)"
          textAnchor="middle"
          letterSpacing="0.1em"
          transform={`rotate(-90,12,${PADDING.top + PLOT_H / 2})`}
        >
          f(x)
        </text>

        {/* Sigma shading for normal distribution */}
        {sigmaShading && (
          <>
            {[...sigmaShading].reverse().map((region, i) => {
              const fromX = Math.max(region.from, range.min);
              const toX = Math.min(region.to, range.max);
              const fromSx = toSvgX(fromX);
              const toSx = toSvgX(toX);
              const baseY = toSvgY(0);

              const sigmaPoints = points.filter((p) => p.x >= fromX && p.x <= toX);
              if (sigmaPoints.length === 0) return null;

              const fillPath =
                sigmaPoints
                  .map((p, j) => `${j === 0 ? "M" : "L"}${toSvgX(p.x)},${toSvgY(p.y)}`)
                  .join(" ") + ` L${toSx},${baseY} L${fromSx},${baseY}Z`;

              return (
                <g key={i}>
                  <path d={fillPath} fill={`url(#sigmaGrad${sigmaShading.length - 1 - i})`} />
                  <line
                    x1={fromSx}
                    y1={PADDING.top}
                    x2={fromSx}
                    y2={baseY}
                    stroke="#6366f1"
                    strokeWidth="1"
                    strokeDasharray="3,3"
                    opacity="0.4"
                  />
                  <line
                    x1={toSx}
                    y1={PADDING.top}
                    x2={toSx}
                    y2={baseY}
                    stroke="#6366f1"
                    strokeWidth="1"
                    strokeDasharray="3,3"
                    opacity="0.4"
                  />
                  <text
                    x={(fromSx + toSx) / 2}
                    y={PADDING.top + 16 + i * 16}
                    fill="#818cf8"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    {region.label}: {(region.probability * 100).toFixed(1)}%
                  </text>
                </g>
              );
            })}
          </>
        )}

        {/* Area fill */}
        {areaD && <path d={areaD} fill="url(#areaGrad)" />}

        {/* Comparison overlays */}
        {showComparison &&
          DISTRIBUTIONS.filter((d) => d.type !== activeType).map((dist) => {
            const compRange = getDistributionRange(dist.type, params);
            const compPoints = getDistributionPoints(dist.type, params, compRange, 200);
            const compMaxY = Math.max(...compPoints.map((p) => p.y)) * 1.15 || 1;
            const scaleX = (x: number) =>
              PADDING.left + ((x - range.min) / (range.max - range.min)) * PLOT_W;
            const scaleY = (y: number) => PADDING.top + PLOT_H - (y / maxY) * PLOT_H;

            if (dist.type === "binomial") {
              return compPoints.map((p, i) => {
                const cx = scaleX(
                  (p.x * (range.max - range.min)) / (compRange.max - compRange.min) + range.min
                );
                const cy = scaleY((p.y * maxY) / compMaxY);
                const barW = Math.max(2, (PLOT_W / (compPoints.length + 1)) * 0.5);
                return (
                  <rect
                    key={dist.type + i}
                    x={cx - barW / 2}
                    y={cy}
                    width={barW}
                    height={toSvgY(0) - cy}
                    fill={dist.color}
                    opacity="0.2"
                  />
                );
              });
            }

            const dPath = compPoints
              .map((p, i) => {
                const sx = scaleX(
                  (p.x * (range.max - range.min)) / (compRange.max - compRange.min) + range.min
                );
                const sy = scaleY((p.y * maxY) / compMaxY);
                return `${i === 0 ? "M" : "L"}${sx},${sy}`;
              })
              .join(" ");

            return (
              <path
                key={dist.type}
                d={dPath}
                fill="none"
                stroke={dist.color}
                strokeWidth="1.5"
                strokeDasharray="6,4"
                opacity="0.5"
              />
            );
          })}

        {/* Main curve */}
        <path
          d={pathD}
          fill={activeType === "binomial" ? color : "none"}
          fillOpacity={0.8}
          stroke={activeType === "binomial" ? "none" : color}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Axes */}
        <line
          x1={PADDING.left}
          y1={PADDING.top}
          x2={PADDING.left}
          y2={PADDING.top + PLOT_H}
          stroke="rgba(99,102,241,0.2)"
          strokeWidth="1"
        />
        <line
          x1={PADDING.left}
          y1={PADDING.top + PLOT_H}
          x2={PADDING.left + PLOT_W}
          y2={PADDING.top + PLOT_H}
          stroke="rgba(99,102,241,0.2)"
          strokeWidth="1"
        />

        {/* Legend for comparison */}
        {showComparison && (
          <g transform={`translate(${PADDING.left + PLOT_W - 160}, ${PADDING.top + 10})`}>
            <rect
              x="-8"
              y="-8"
              width="165"
              height="85"
              rx="4"
              fill="var(--color-bg-floating)"
              stroke="rgba(99,102,241,0.15)"
            />
            {DISTRIBUTIONS.map((d, i) => (
              <g key={d.type} transform={`translate(4, ${i * 18 + 4})`}>
                <line
                  x1="0"
                  y1="6"
                  x2="20"
                  y2="6"
                  stroke={d.color}
                  strokeWidth={d.type === activeType ? 2.5 : 1.5}
                  strokeDasharray={d.type === activeType ? "none" : "6,4"}
                />
                <text
                  x="26"
                  y="10"
                  fill="var(--color-fg-secondary)"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {d.label}
                </text>
              </g>
            ))}
          </g>
        )}
      </svg>

      {/* Sigma rule buttons for normal distribution */}
      {activeType === "normal" && (
        <div className="mt-3 flex items-center gap-2">
          <span className="text-fg-disabled font-mono text-[9px] tracking-[0.22em] uppercase">
            68-95-99.7 法则
          </span>
          {([1, 2, 3] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSigmaRegion(s)}
              className={`cursor-pointer border px-2.5 py-1 font-mono text-[10px] tracking-wider transition-all ${
                sigmaRegion === s
                  ? "border-accent-indigo/40 bg-accent-indigo/10"
                  : "border-border-faint text-fg-muted hover:text-fg-secondary"
              }`}
              style={sigmaRegion === s ? { color } : undefined}
            >
              {s}σ
            </button>
          ))}
          <span className="text-fg-muted font-mono text-[10px]">
            {sigmaRegion === 1 ? "≈ 68.27%" : sigmaRegion === 2 ? "≈ 95.45%" : "≈ 99.73%"}
          </span>
        </div>
      )}
    </div>
  );
}
