"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import "../experiments/range-input.css";
import {
  CX,
  CY,
  DEFICIENCY_LABEL_RADIUS,
  EXCESS_LABEL_RADIUS,
  LEANING_LABEL,
  RADIUS,
  SVG_H,
  SVG_W,
  VIRTUE_PAIRS,
  getPolygonPoints,
  leaningOf,
  polarToCart,
  summarizeVirtues,
} from "./virtue-radar-model";

// The halo keeps a label readable where it crosses a spoke, a ring or the polygons.
const EXTREME_LABEL_PROPS = {
  textAnchor: "middle",
  dominantBaseline: "middle",
  fontSize: "7",
  fontFamily: "var(--font-mono)",
  stroke: "var(--color-bg-panel)",
  strokeWidth: 2.5,
  paintOrder: "stroke",
} as const;

export default function VirtueRadar() {
  const [userValues, setUserValues] = useState<number[]>(VIRTUE_PAIRS.map(() => 0.5));
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [showExcess, setShowExcess] = useState(false);

  const meanPoints = useMemo(() => getPolygonPoints(VIRTUE_PAIRS.map((v) => v.mean)), []);
  const userPoints = useMemo(() => getPolygonPoints(userValues), [userValues]);
  const summary = useMemo(() => summarizeVirtues(userValues), [userValues]);

  const n = VIRTUE_PAIRS.length;
  const angleStep = 360 / n;

  const handleSliderChange = (idx: number, value: number) => {
    setUserValues((prev) => {
      const next = [...prev];
      next[idx] = value;
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="border-border-faint bg-bg-panel relative overflow-hidden rounded-lg border p-4">
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="flex-1">
            <svg
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              className="h-auto w-full"
              style={{ maxHeight: 400 }}
            >
              <defs>
                <radialGradient id="virtue-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--color-accent-gold)" stopOpacity="0.04" />
                  <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width={SVG_W} height={SVG_H} fill="url(#virtue-glow)" />

              {[0.25, 0.5, 0.75, 1].map((scale) => (
                <polygon
                  key={scale}
                  points={Array.from({ length: n }, (_, i) => {
                    const [x, y] = polarToCart(i * angleStep, scale * RADIUS);
                    return `${x},${y}`;
                  }).join(" ")}
                  fill="none"
                  stroke="var(--color-border-faint)"
                  strokeWidth={scale === 1 ? 1 : 0.5}
                  strokeDasharray={scale === 1 ? undefined : "2 3"}
                />
              ))}

              {VIRTUE_PAIRS.map((_, i) => {
                const [x, y] = polarToCart(i * angleStep, RADIUS);
                return (
                  <line
                    key={i}
                    x1={CX}
                    y1={CY}
                    x2={x}
                    y2={y}
                    stroke="var(--color-border-faint)"
                    strokeWidth="0.5"
                  />
                );
              })}

              <motion.polygon
                points={meanPoints}
                fill="#c8a45a"
                fillOpacity="0.08"
                stroke="#c8a45a"
                strokeWidth="1.5"
                strokeOpacity="0.5"
                strokeDasharray="4 3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              />

              <motion.polygon
                points={userPoints}
                fill="#6366f1"
                fillOpacity="0.12"
                stroke="#6366f1"
                strokeWidth="2"
                strokeOpacity="0.7"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />

              {VIRTUE_PAIRS.map((virtue, i) => {
                const [lx, ly] = polarToCart(i * angleStep, RADIUS + 24);
                const isHovered = hoveredIdx === i;
                return (
                  <g key={i}>
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={isHovered ? "var(--color-accent-gold)" : "var(--color-fg-muted)"}
                      fontSize="10"
                      fontWeight={isHovered ? "600" : "400"}
                      fontFamily="var(--font-sans)"
                      className="pointer-events-none transition-colors select-none"
                    >
                      {virtue.name}
                    </text>
                    <text
                      x={lx}
                      y={ly + 12}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="var(--color-fg-disabled)"
                      fontSize="7"
                      fontFamily="var(--font-mono)"
                      className="pointer-events-none select-none"
                    >
                      {virtue.nameEn}
                    </text>
                  </g>
                );
              })}

              {VIRTUE_PAIRS.map((virtue, i) => {
                const [ux, uy] = polarToCart(i * angleStep, userValues[i]! * RADIUS);
                return (
                  <motion.circle
                    key={`user-${i}`}
                    cx={ux}
                    cy={uy}
                    r={hoveredIdx === i ? 5 : 3.5}
                    fill="#6366f1"
                    stroke="#fff"
                    strokeWidth={1}
                    animate={{ cx: ux, cy: uy }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                );
              })}

              {showExcess &&
                VIRTUE_PAIRS.map((virtue, i) => {
                  const [ex, ey] = polarToCart(i * angleStep, EXCESS_LABEL_RADIUS);
                  const [dx, dy] = polarToCart(i * angleStep, DEFICIENCY_LABEL_RADIUS);
                  return (
                    <g key={`extreme-${i}`} className="pointer-events-none select-none">
                      <text x={ex} y={ey} fill="#e06c75" {...EXTREME_LABEL_PROPS}>
                        {virtue.excess}
                      </text>
                      <text x={dx} y={dy} fill="#61afef" {...EXTREME_LABEL_PROPS}>
                        {virtue.deficiency}
                      </text>
                    </g>
                  );
                })}

              <text
                x={CX}
                y={SVG_H - 8}
                textAnchor="middle"
                fill="var(--color-fg-disabled)"
                fontSize="9"
                fontFamily="var(--font-mono)"
                letterSpacing="0.12em"
              >
                Aristotle&apos;s Virtue Ethics · 亚里士多德美德伦理
              </text>
            </svg>
          </div>

          <div className="flex w-full flex-col gap-3 lg:w-72">
            <div className="border-border-faint bg-bg-elevated space-y-2 p-4">
              <div className="flex items-center justify-between">
                <span className="text-fg-primary font-mono text-[10px] tracking-[0.18em]">
                  中道契合度
                </span>
                <span className="font-mono text-[11px] font-semibold text-indigo-400">
                  {Math.round(summary.closeness * 100)}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-fg-primary font-mono text-[10px] tracking-[0.18em]">
                  近中道
                </span>
                <span className="font-mono text-[11px] font-semibold text-amber-400">
                  {summary.atMean} / {n} 项
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-fg-primary font-mono text-[10px] tracking-[0.18em]">
                  偏差
                </span>
                <span className="text-fg-secondary font-mono text-[11px]">{summary.verdict}</span>
              </div>
              <p className="text-fg-disabled text-[10px] leading-relaxed">
                美德在中道，不在两端：滑块离金色中道线越近，契合度越高；过度与不足同样扣分。
              </p>
            </div>

            <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
              {VIRTUE_PAIRS.map((virtue, i) => (
                <div
                  key={i}
                  className="border-border-faint bg-bg-elevated hover:border-fg-disabled/30 rounded border p-2.5 transition-colors"
                  onPointerEnter={() => setHoveredIdx(i)}
                  onPointerLeave={() => setHoveredIdx(null)}
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-fg-primary font-mono text-[10px] tracking-[0.08em]">
                      {virtue.name}
                      <span className="text-fg-disabled ml-1">{virtue.nameEn}</span>
                    </span>
                    <span className="font-mono text-[10px] text-indigo-400">
                      {LEANING_LABEL[leaningOf(userValues[i]!, virtue.mean)]} ·{" "}
                      {(userValues[i]! * 100).toFixed(0)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-fg-disabled w-8 text-right font-mono text-[8px]">
                      {virtue.deficiency}
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={userValues[i]}
                      onChange={(e) => handleSliderChange(i, Number(e.target.value))}
                      className="accent-accent-indigo flex-1"
                      aria-label={`${virtue.name}滑块`}
                    />
                    <span className="text-fg-disabled w-8 font-mono text-[8px]">
                      {virtue.excess}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowExcess((v) => !v)}
              className={`cursor-pointer border px-3 py-2 font-mono text-[10px] tracking-[0.12em] transition-all ${
                showExcess
                  ? "border-amber-500/50 bg-amber-500/10 text-amber-400"
                  : "border-border-faint text-fg-secondary hover:border-fg-disabled/30"
              }`}
            >
              {showExcess ? "隐藏极端" : "显示过度与不足"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
