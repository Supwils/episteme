"use client";

import { standardNormalDensity } from "@/lib/normal-distribution";
import {
  areaUnderRoc,
  detectionRoc,
  formatPercent,
  formatSigned,
  type DetectionRates,
} from "@/lib/psychology/signal-detection";

type Point = { x: number; y: number };

const WIDTH = 420;
const HEIGHT = 250;
const LEFT = 47;
const RIGHT = 398;
const TOP = 29;
const BASE = 206;
const NOISE = "var(--color-fg-secondary)";
const SIGNAL = "var(--color-accent-gold)";
const INK = "var(--color-fg-primary)";
const GRID = "var(--color-border-faint)";
const LEVELS = [0, 0.25, 0.5, 0.75, 1];
const EVIDENCE_TICKS = [-3, -1, 1, 3, 5];
const EVIDENCE_RANGE = { min: -3.5, max: 6.5 };

function plotPath(points: readonly Point[]) {
  return points.map(({ x, y }, i) => `${i ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
}

function sampleRange(min: number, max: number, shape: (value: number) => Point) {
  return Array.from({ length: 91 }, (_, index) => shape(min + (index / 90) * (max - min)));
}

export function EvidencePlot({ rates }: { rates: DetectionRates }) {
  const threshold = rates.criterion + rates.separation / 2;
  const { min, max } = EVIDENCE_RANGE;
  const toX = (x: number) => LEFT + ((x - min) / (max - min)) * (RIGHT - LEFT);
  const shape = (mean: number) => (value: number) => ({
    x: toX(value),
    y: BASE - (standardNormalDensity(value - mean) / 0.43) * (BASE - TOP),
  });

  return (
    <figure>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`证据分布。阈值 ${formatSigned(threshold)}，击中率 ${formatPercent(rates.hit)}，虚报率 ${formatPercent(rates.falseAlarm)}。`}
        className="bg-bg-elevated block w-full rounded-xl"
      >
        <text x={LEFT} y="18" fontSize="13" fill={NOISE}>
          条件概率密度
        </text>
        <text x={RIGHT} y="18" fontSize="13" fill={INK} textAnchor="end">
          阈值右侧报「有」
        </text>
        <path d={`M ${LEFT} ${TOP} V ${BASE} H ${RIGHT}`} stroke={NOISE} fill="none" />
        {EVIDENCE_TICKS.map((tick) => (
          <g key={tick}>
            <path d={`M ${toX(tick)} ${BASE} v 4`} stroke={NOISE} />
            <text x={toX(tick)} y={BASE + 19} fontSize="12" fill={NOISE} textAnchor="middle">
              {tick}
            </text>
          </g>
        ))}
        {[
          { mean: 0, color: NOISE, label: "噪声" },
          { mean: rates.separation, color: SIGNAL, label: "信号加噪声" },
        ].map(({ mean, color, label }) => {
          const project = shape(mean);
          const tail = plotPath(sampleRange(threshold, max, project));
          return (
            <g key={label}>
              <path
                d={`${tail} L${RIGHT} ${BASE} H${toX(threshold)}Z`}
                fill={color}
                fillOpacity="0.19"
              />
              <path
                d={plotPath(sampleRange(min, max, project))}
                stroke={color}
                strokeWidth="2.2"
                fill="none"
              />
            </g>
          );
        })}
        <path
          d={`M ${toX(threshold)} ${TOP} V ${BASE}`}
          stroke={INK}
          strokeWidth="1.3"
          strokeDasharray="5 4"
        />
        <text x={RIGHT} y={HEIGHT - 10} textAnchor="end" fill={NOISE} fontSize="12">
          证据强度
        </text>
      </svg>
      <figcaption className="text-fg-secondary mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs leading-relaxed">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-5" style={{ background: NOISE }} />
          噪声
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-5" style={{ background: SIGNAL }} />
          信号加噪声
        </span>
        {rates.separation === 0 && <span>两条曲线完全重合。</span>}
      </figcaption>
    </figure>
  );
}

export function RocPlot({ rates }: { rates: DetectionRates }) {
  const toX = (value: number) => LEFT + value * (RIGHT - LEFT);
  const toY = (value: number) => BASE - value * (BASE - TOP);
  const curve = detectionRoc(rates.separation).map(({ hit, falseAlarm }) => ({
    x: toX(falseAlarm),
    y: toY(hit),
  }));
  const x = toX(rates.falseAlarm);
  const y = toY(rates.hit);
  const area = formatPercent(areaUnderRoc(rates.separation));

  return (
    <figure>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`ROC 曲线。当前虚报率 ${formatPercent(rates.falseAlarm)}，击中率 ${formatPercent(rates.hit)}，曲线下面积 ${area}。`}
        className="bg-bg-elevated block w-full rounded-xl"
      >
        <text x={LEFT} y="18" fontSize="13" fill={NOISE}>
          击中率
        </text>
        <text x={RIGHT} y="18" fontSize="13" fill={INK} textAnchor="end">
          AUC {area}
        </text>
        {LEVELS.map((level) => (
          <g key={level} fontSize="12" fill={NOISE}>
            <path d={`M ${LEFT} ${toY(level)} H${RIGHT}`} stroke={GRID} />
            <text x={LEFT - 6} y={toY(level) + 4} textAnchor="end">
              {level * 100}%
            </text>
            <path d={`M ${toX(level)} ${BASE} v 4`} stroke={NOISE} />
            <text x={toX(level)} y={BASE + 19} textAnchor="middle">
              {level * 100}%
            </text>
          </g>
        ))}
        <path
          d={`M ${LEFT} ${BASE} L${RIGHT} ${TOP}`}
          fill="none"
          stroke={NOISE}
          strokeDasharray="4 4"
        />
        <path d={plotPath(curve)} fill="none" stroke={SIGNAL} strokeWidth="2.25" />
        <path
          d={`M ${LEFT} ${y} H${x} V${BASE}`}
          fill="none"
          stroke={INK}
          strokeDasharray="3.5 3.5"
        />
        <circle
          cx={x}
          cy={y}
          r="5"
          fill={SIGNAL}
          stroke="var(--color-bg-elevated)"
          strokeWidth="1.5"
        />
        <text x={RIGHT} y={HEIGHT - 7} textAnchor="end" fill={NOISE} fontSize="12">
          虚报率
        </text>
      </svg>
      <figcaption className="text-fg-secondary mt-2 text-xs leading-relaxed">
        移动判断标准，圆点沿曲线走。改变分布距离，整条曲线随之变化。
      </figcaption>
    </figure>
  );
}
