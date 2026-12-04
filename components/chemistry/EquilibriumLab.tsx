"use client";

import { useId, useState } from "react";
import {
  clampQuotient,
  direction,
  directionLabel,
  drivingForce,
  QUOTIENT_MAX,
  QUOTIENT_MIN,
  QUOTIENT_STEP,
  reversibleReaction,
} from "@/lib/chemistry/equilibrium";

const TIME_MAX = 6;
const CHART_W = 470;
const CHART_H = 252;
const CHART = { left: 51, right: 449, top: 28, base: 213 };
const BASELINE = "var(--color-fg-secondary)";
const CATALYST = "var(--color-accent-gold)";
const EQUILIBRIUM = "var(--color-accent-cyan)";
const percent = (fraction: number) => `${(fraction * 100).toFixed(1)}%`;

type Reaction = ReturnType<typeof reversibleReaction>;

function ReactionTimeline({
  slow,
  fast,
  time,
  scale,
}: {
  slow: Reaction;
  fast: Reaction;
  time: number;
  scale: number;
}) {
  const x = (t: number) => CHART.left + (t / TIME_MAX) * (CHART.right - CHART.left);
  const y = (fraction: number) => CHART.base - fraction * (CHART.base - CHART.top);
  const path = (reaction: Reaction) =>
    Array.from({ length: 91 }, (_, index) => {
      const t = (index * TIME_MAX) / 90;
      return `${index ? "L" : "M"}${x(t).toFixed(2)} ${y(reaction.at(t).product).toFixed(2)}`;
    }).join(" ");

  return (
    <figure>
      <svg
        viewBox={`0 0 ${CHART_W} ${CHART_H}`}
        className="bg-bg-elevated block w-full rounded-xl"
        role="img"
        aria-label={`产物 B 的占比随时间变化。初值 ${percent(slow.initialProduct)}，两条曲线共同趋近 ${percent(slow.equilibriumProduct)}。`}
      >
        <g fill={BASELINE} fontSize="13">
          <text x={CHART.left} y="18">
            B 的占比
          </text>
          <text x={CHART.right} y={CHART_H - 6} textAnchor="end">
            模型时间
          </text>
          {[0, 0.25, 0.5, 0.75, 1].map((value) => (
            <g key={value}>
              <path
                d={`M${CHART.left} ${y(value)} H${CHART.right}`}
                stroke="var(--color-border-subtle)"
              />
              <text x={CHART.left - 7} y={y(value) + 4} textAnchor="end">
                {value * 100}%
              </text>
            </g>
          ))}
          {Array.from({ length: TIME_MAX + 1 }, (_, position) => (
            <text key={position} x={x(position)} y={CHART.base + 16} textAnchor="middle">
              {position}
            </text>
          ))}
        </g>
        <path
          d={`M${CHART.left} ${y(slow.equilibriumProduct)} H${CHART.right}`}
          stroke={EQUILIBRIUM}
          strokeWidth="1.7"
          strokeDasharray="6 4"
        />
        <path
          d={path(slow)}
          stroke={BASELINE}
          strokeWidth="2"
          fill="none"
          strokeDasharray={scale > 1 ? "4 3" : undefined}
        />
        {scale > 1 && <path d={path(fast)} stroke={CATALYST} strokeWidth="2.4" fill="none" />}
        <path
          d={`M${x(time)} ${CHART.top} V${CHART.base}`}
          stroke={BASELINE}
          strokeDasharray="2 4"
        />
        <circle cx={x(time)} cy={y(slow.at(time).product)} r="3.7" fill={BASELINE} />
        {scale > 1 && <circle cx={x(time)} cy={y(fast.at(time).product)} r="4.3" fill={CATALYST} />}
      </svg>
      <figcaption className="text-fg-secondary mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs leading-relaxed">
        <span>灰线 · 基准速率</span>
        {scale > 1 && <span>彩线 · {scale} 倍速率</span>}
        <span>
          {slow.initialProduct === slow.equilibriumProduct ? "曲线重合于平衡线" : "横虚线"} · 平衡时
          B 占 {percent(slow.equilibriumProduct)}
        </span>
      </figcaption>
    </figure>
  );
}

function RangeControl({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  const labelId = useId();

  return (
    <label className="text-fg-secondary block text-sm">
      <span className="flex items-baseline justify-between gap-2">
        <span id={labelId}>{label}</span>
        <span className="text-fg-primary font-mono" aria-hidden="true">
          {display}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-labelledby={labelId}
        aria-valuetext={display}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        className="accent-accent-gold h-9 w-full"
      />
    </label>
  );
}

export function EquilibriumLab() {
  const [q, setQ] = useState(0.4);
  const [k, setK] = useState(2.5);
  const [scale, setScale] = useState(3);
  const [time, setTime] = useState(1);
  const slow = reversibleReaction(q, k, 1);
  const fast = reversibleReaction(q, k, scale);
  const selected = fast.at(time);
  const way = direction(q, k);
  const comparisons =
    scale === 1
      ? [{ key: "slow", label: "基准速率", reaction: slow }]
      : [
          { key: "slow", label: "基准速率", reaction: slow },
          { key: "fast", label: `${scale} 倍速率`, reaction: fast },
        ];

  return (
    <div className="border-border-faint bg-bg-near space-y-4 rounded-2xl border p-4 sm:p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <RangeControl
          label="初始反应商 Q"
          min={QUOTIENT_MIN}
          max={QUOTIENT_MAX}
          step={QUOTIENT_STEP}
          value={q}
          display={q.toFixed(1)}
          onChange={(value) => setQ(clampQuotient(value))}
        />
        <RangeControl
          label="平衡常数 K"
          min={QUOTIENT_MIN}
          max={QUOTIENT_MAX}
          step={QUOTIENT_STEP}
          value={k}
          display={k.toFixed(1)}
          onChange={(value) => setK(clampQuotient(value))}
        />
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-fg-primary text-sm">
          起始时{directionLabel(way)}。ln(K/Q) = {drivingForce(q, k).toFixed(2)}。
        </p>
        <button
          type="button"
          onClick={() => setQ(k)}
          className="text-fg-primary min-h-10 px-1 text-sm underline underline-offset-4"
        >
          把 Q 调到 K
        </button>
      </div>

      <ReactionTimeline slow={slow} fast={fast} time={time} scale={scale} />
      <div className="grid gap-3 sm:grid-cols-2">
        <RangeControl
          label="正逆速率共同倍数"
          min={1}
          max={5}
          step={1}
          value={scale}
          display={`${scale} 倍`}
          onChange={setScale}
        />
        <RangeControl
          label="查看模型时间"
          min={0}
          max={TIME_MAX}
          step={0.1}
          value={time}
          display={time.toFixed(1)}
          onChange={setTime}
        />
      </div>
      <table className="border-border-faint text-fg-secondary w-full table-fixed border text-left text-xs sm:text-sm">
        <caption className="text-fg-primary mb-2 text-left text-sm font-medium">
          同一时间 t = {time.toFixed(1)} 的读数
        </caption>
        <thead className="text-fg-primary bg-bg-elevated">
          <tr>
            <th scope="col" className="p-2">
              情景
            </th>
            <th scope="col" className="p-2">
              B 占比
            </th>
            <th scope="col" className="p-2">
              正向速率
            </th>
            <th scope="col" className="p-2">
              逆向速率
            </th>
          </tr>
        </thead>
        <tbody>
          {comparisons.map(({ key, label, reaction }) => {
            const reading = reaction.at(time);
            return (
              <tr key={key} className="border-border-faint border-t">
                <th scope="row" className="text-fg-primary p-2 font-medium">
                  {label}
                </th>
                <td className="p-2 font-mono tabular-nums">{percent(reading.product)}</td>
                <td className="p-2 font-mono tabular-nums">{reading.forward.toFixed(3)}</td>
                <td className="p-2 font-mono tabular-nums">{reading.reverse.toFixed(3)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p
        role="status"
        className="text-fg-primary bg-bg-elevated rounded-lg px-3 py-2.5 text-sm leading-relaxed"
      >
        当前 Q = {selected.quotient.toFixed(3)}。
        {way === "equilibrium"
          ? "正向与逆向速率相等，组成保持恒定。"
          : scale === 1
            ? `距平衡的初始差距降到 5% 时，模型时间约为 ${slow.timeToFivePercent.toFixed(2)}。`
            : `距平衡的初始差距降到 5% 时，基准需 ${slow.timeToFivePercent.toFixed(2)} 单位时间，加速后需 ${fast.timeToFivePercent.toFixed(2)}。`}
      </p>
    </div>
  );
}
