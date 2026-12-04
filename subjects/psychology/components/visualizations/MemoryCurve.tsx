"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PRODUCT_EASE } from "@/subjects/psychology/lib/constants";

const SVG_W = 700;
const SVG_H = 380;
const PAD = { top: 30, right: 30, bottom: 50, left: 60 };
const PLOT_W = SVG_W - PAD.left - PAD.right;
const PLOT_H = SVG_H - PAD.top - PAD.bottom;

// The chart ends on day 30, so the last curve segment is the state on arriving there.
const X_MAX = 720;
const Y_MAX = 100;

// Ebbinghaus's own 1885 fit to his savings data: b = 100k / ((log10 t)^c + k), t in minutes.
const SAVINGS_K = 1.84;
const SAVINGS_C = 1.25;
// Illustrative assumption, not a measured constant: each review multiplies k by this much.
const REVIEW_K_FACTOR = 2.5;
// Retention falls to about 47% within the first hour, a fraction of one step of a uniform grid
// over 720 h, so samples are spaced geometrically from the start of each segment.
const SAMPLE_RATIO = 1.1;
const FIRST_SAMPLE_HOUR = 1 / 60;

const TIME_LABELS = [
  { h: 0, label: "0" },
  { h: 24, label: "1天" },
  { h: 72, label: "3天" },
  { h: 168, label: "1周" },
  { h: 336, label: "2周" },
  { h: 720, label: "1月" },
];

const OPTIMAL_INTERVALS = [
  { label: "第1次复习", hour: 1, color: "#22c55e" },
  { label: "第2次复习", hour: 24, color: "#3b82f6" },
  { label: "第3次复习", hour: 168, color: "#8b5cf6" },
  { label: "第4次复习", hour: 720, color: "#f59e0b" },
];

const kAfterReviews = (reviews: number) => SAVINGS_K * REVIEW_K_FACTOR ** reviews;

export function savingsRetention(hours: number, k: number = SAVINGS_K): number {
  const minutes = hours * 60;
  // The fit starts at one minute, where it reads 100%; before that log10 t is zero or negative.
  if (minutes <= 1) return 100;
  return (100 * k) / (Math.log10(minutes) ** SAVINGS_C + k);
}

function hexToRgba(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// Node and the browser differ in the last bits of log10 and fractional powers; unrounded, the
// server-rendered path fails hydration. Four decimals keep the first minutes, which span a
// hundredth of a pixel, from collapsing onto one x.
const roundCoordinate = (value: number) => Math.round(value * 10000) / 10000;

function scaleX(hour: number): number {
  return roundCoordinate(PAD.left + (hour / X_MAX) * PLOT_W);
}

function scaleY(retention: number): number {
  return roundCoordinate(PAD.top + ((Y_MAX - retention) / Y_MAX) * PLOT_H);
}

interface Segment {
  start: number;
  end: number;
  reviews: number;
}

// Each review restarts the clock; `reviews` counts those already held when the segment begins.
function buildSegments(reviewHours: number[]): Segment[] {
  const segments: Segment[] = [];
  let cursor = 0;
  reviewHours.forEach((hour, reviews) => {
    if (hour > cursor) segments.push({ start: cursor, end: hour, reviews });
    cursor = hour;
  });
  if (cursor < X_MAX) segments.push({ start: cursor, end: X_MAX, reviews: reviewHours.length });
  return segments;
}

function sampleOffsets(duration: number): number[] {
  const offsets = [0];
  if (duration > FIRST_SAMPLE_HOUR) {
    const steps = Math.ceil(Math.log(duration / FIRST_SAMPLE_HOUR) / Math.log(SAMPLE_RATIO));
    for (let i = 0; i < steps; i++) {
      offsets.push(FIRST_SAMPLE_HOUR * (duration / FIRST_SAMPLE_HOUR) ** (i / steps));
    }
  }
  offsets.push(duration);
  return offsets;
}

function generateCurvePath(reviewHours: number[]): string {
  const points: string[] = [];
  for (const segment of buildSegments(reviewHours)) {
    const k = kAfterReviews(segment.reviews);
    for (const offset of sampleOffsets(segment.end - segment.start)) {
      points.push(`${scaleX(segment.start + offset)} ${scaleY(savingsRetention(offset, k))}`);
    }
  }
  // At the chart boundary there is no subsequent segment to draw the review's reset.
  if (reviewHours.includes(X_MAX)) points.push(`${scaleX(X_MAX)} ${scaleY(100)}`);
  return `M ${points.join(" L ")}`;
}

// Weeks only when the interval is a whole number of them: 720 h is 30 days, not 4.2857… weeks.
function formatInterval(hour: number): string {
  if (hour < 24) return `${hour}小时`;
  if (hour % 168 === 0) return `${hour / 168}周`;
  return `${hour / 24}天`;
}

export default function MemoryCurve() {
  const reduce = useReducedMotion();
  const [reviewCount, setReviewCount] = useState(0);

  const reviewPoints = useMemo(() => {
    const intervals = OPTIMAL_INTERVALS.slice(0, reviewCount);
    return intervals.map((iv, index) => ({
      ...iv,
      retention: savingsRetention(
        iv.hour - (intervals[index - 1]?.hour ?? 0),
        kAfterReviews(index)
      ),
    }));
  }, [reviewCount]);

  const reviewHours = useMemo(() => reviewPoints.map((review) => review.hour), [reviewPoints]);
  const curvePath = useMemo(() => generateCurvePath(reviewHours), [reviewHours]);
  const noReviewPath = useMemo(() => generateCurvePath([]), []);

  // A review held on day 30 is not counted in either card: both describe what is still
  // remembered on arriving there, the value its marker plots. Counting it would always read 100%.
  const arrival = useMemo(() => buildSegments(reviewHours).at(-1)!, [reviewHours]);
  const retentionAt30Days = Math.round(
    savingsRetention(arrival.end - arrival.start, kAfterReviews(arrival.reviews))
  );
  const reviewedOnDay30 = reviewHours.includes(X_MAX);

  const handleSliderChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setReviewCount(Number(e.target.value));
  }, []);

  return (
    <div className="w-full">
      <div className="mb-4">
        <p className="text-fg-muted font-mono text-[10px] tracking-[0.42em] uppercase">
          艾宾浩斯遗忘曲线
        </p>
        <h2 className="font-display text-fg-primary mt-1 text-lg font-semibold">
          记忆曲线与间隔重复
        </h2>
      </div>

      <div className="border-border-faint bg-bg-panel border p-6 backdrop-blur-md">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="h-auto w-full"
          role="img"
          aria-label="艾宾浩斯遗忘曲线与间隔重复效果"
        >
          <defs>
            <linearGradient id="mc-area-no-review" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(239,68,68,0.15)" />
              <stop offset="100%" stopColor="rgba(239,68,68,0)" />
            </linearGradient>
            <linearGradient id="mc-area-review" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(139,92,246,0.2)" />
              <stop offset="100%" stopColor="rgba(139,92,246,0)" />
            </linearGradient>
          </defs>

          {[0, 20, 40, 60, 80, 100].map((v) => (
            <g key={`grid-${v}`}>
              <line
                x1={PAD.left}
                y1={scaleY(v)}
                x2={PAD.left + PLOT_W}
                y2={scaleY(v)}
                stroke="var(--color-border-faint)"
                strokeWidth={0.5}
              />
              <text
                x={PAD.left - 8}
                y={scaleY(v)}
                textAnchor="end"
                dominantBaseline="central"
                fill="var(--color-fg-muted)"
                fontSize={10}
                fontFamily="var(--font-mono)"
              >
                {v}%
              </text>
            </g>
          ))}

          {TIME_LABELS.map((tl) => (
            <g key={`time-${tl.h}`}>
              <line
                x1={scaleX(tl.h)}
                y1={PAD.top}
                x2={scaleX(tl.h)}
                y2={PAD.top + PLOT_H}
                stroke="var(--color-border-faint)"
                strokeWidth={0.5}
              />
              <text
                x={scaleX(tl.h)}
                y={PAD.top + PLOT_H + 20}
                textAnchor="middle"
                fill="var(--color-fg-muted)"
                fontSize={10}
                fontFamily="var(--font-mono)"
              >
                {tl.label}
              </text>
            </g>
          ))}

          <text
            x={PAD.left + PLOT_W / 2}
            y={SVG_H - 6}
            textAnchor="middle"
            fill="var(--color-fg-muted)"
            fontSize={10}
            fontFamily="var(--font-mono)"
            letterSpacing="0.1em"
          >
            学习后时间
          </text>

          <text
            x={14}
            y={PAD.top + PLOT_H / 2}
            textAnchor="middle"
            fill="var(--color-fg-muted)"
            fontSize={10}
            fontFamily="var(--font-mono)"
            letterSpacing="0.1em"
            transform={`rotate(-90, 14, ${PAD.top + PLOT_H / 2})`}
          >
            记忆保留率
          </text>

          <path
            d={`${noReviewPath} L ${scaleX(X_MAX)} ${scaleY(0)} L ${scaleX(0)} ${scaleY(0)} Z`}
            fill="url(#mc-area-no-review)"
          />
          <motion.path
            d={noReviewPath}
            fill="none"
            stroke="rgba(239,68,68,0.5)"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduce ? 0 : 1.5, ease: PRODUCT_EASE }}
          />

          {reviewCount > 0 && (
            <>
              <path
                d={`${curvePath} L ${scaleX(X_MAX)} ${scaleY(0)} L ${scaleX(0)} ${scaleY(0)} Z`}
                fill="url(#mc-area-review)"
              />
              <motion.path
                d={curvePath}
                fill="none"
                stroke="#9b7dc4"
                strokeWidth={2}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reduce ? 0 : 1, ease: PRODUCT_EASE }}
              />
            </>
          )}

          {reviewPoints.map((iv, i) => (
            <motion.g
              key={iv.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.3, delay: i * 0.1 }}
            >
              <line
                x1={scaleX(iv.hour)}
                y1={PAD.top}
                x2={scaleX(iv.hour)}
                y2={PAD.top + PLOT_H}
                stroke={hexToRgba(iv.color, 0.4)}
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <circle cx={scaleX(iv.hour)} cy={scaleY(iv.retention)} r={4} fill={iv.color} />
              <text
                x={scaleX(iv.hour)}
                y={PAD.top - 8}
                textAnchor="middle"
                fill={iv.color}
                fontSize={9}
                fontFamily="var(--font-mono)"
              >
                {iv.label}
              </text>
            </motion.g>
          ))}

          <text
            x={PAD.left + 10}
            y={PAD.top + 16}
            fill="rgba(239,68,68,0.6)"
            fontSize={10}
            fontFamily="var(--font-mono)"
          >
            不复习
          </text>
          {reviewCount > 0 && (
            <text
              x={PAD.left + 10}
              y={PAD.top + 32}
              fill="var(--color-accent-purple)"
              fontSize={10}
              fontFamily="var(--font-mono)"
            >
              间隔重复（示意）
            </text>
          )}
        </svg>

        <div className="border-border-faint mt-4 border-t pt-4">
          <div className="flex items-center gap-4">
            <span className="text-fg-muted font-mono text-[10px] tracking-[0.22em] whitespace-nowrap uppercase">
              复习次数
            </span>
            <input
              type="range"
              min={0}
              max={4}
              step={1}
              value={reviewCount}
              onChange={handleSliderChange}
              className="accent-accent-purple h-1.5 flex-1 cursor-pointer"
              aria-label="复习次数"
            />
            <span className="text-accent-purple w-8 text-right font-mono text-sm font-bold tabular-nums">
              {reviewCount}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {OPTIMAL_INTERVALS.map((iv, i) => (
              <span
                key={iv.label}
                className={`rounded-sm px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] transition-colors ${
                  i < reviewCount ? "bg-bg-elevated border" : "border border-transparent opacity-30"
                }`}
                style={{
                  borderColor: i < reviewCount ? hexToRgba(iv.color, 0.3) : "transparent",
                  color: i < reviewCount ? iv.color : "var(--color-fg-disabled)",
                }}
              >
                {iv.label}：{formatInterval(iv.hour)}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="border-border-faint bg-bg-near border p-3">
            <p className="text-fg-muted font-mono text-[10px] tracking-[0.18em] uppercase">
              30天后记忆保留率
            </p>
            <p className="font-display text-fg-primary mt-1 text-2xl font-semibold">
              {retentionAt30Days}%
              <span className="text-fg-muted ml-2 text-xs font-normal">
                {reviewCount === 0
                  ? "不复习"
                  : reviewedOnDay30
                    ? `第${reviewCount}次复习前`
                    : `${reviewCount}次复习`}
              </span>
            </p>
          </div>
          <div className="border-border-faint bg-bg-near border p-3">
            <p className="text-fg-muted font-mono text-[10px] tracking-[0.18em]">示意模型参数 k</p>
            <p className="font-display text-fg-primary mt-1 text-2xl font-semibold">
              {arrival.reviews === 0 ? "1×" : `${(REVIEW_K_FACTOR ** arrival.reviews).toFixed(1)}×`}
              <span className="text-fg-muted ml-2 text-xs font-normal">
                {reviewedOnDay30 ? `第${reviewCount}次复习前 · ` : ""}每次复习 ×{REVIEW_K_FACTOR}
              </span>
            </p>
          </div>
        </div>

        <div className="border-border-faint mt-4 border-t pt-4">
          <h4 className="text-fg-muted mb-2 font-mono text-[10px] tracking-[0.22em] uppercase">
            科学背景
          </h4>
          <p className="text-fg-secondary text-sm leading-relaxed">
            <strong className="text-fg-primary">艾宾浩斯遗忘曲线</strong>
            ：「不复习」一线取自 Ebbinghaus, H. (1885). <em>Über das Gedächtnis</em>{" "}
            的节省法数据与他给出的拟合公式。按重学时节省的时间计，20 分钟后约为 58%，1 天后约
            34%，31 天后约 21%，先快后慢。
            <strong className="text-fg-primary">间隔重复</strong>
            （Spaced Repetition）利用复习后遗忘变慢的特点，Anki
            等记忆软件据此安排复习间隔。图中的复习效果是示意模型：假设每次复习把保留率拉回
            100%，并让公式里的参数 k 变为 {REVIEW_K_FACTOR}{" "}
            倍。这个倍数是演示用的假设，不是实测常数。
          </p>
        </div>
      </div>
    </div>
  );
}
