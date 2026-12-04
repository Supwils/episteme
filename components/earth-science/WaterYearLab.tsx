"use client";

import { useState } from "react";
import {
  EVAPOTRANSPIRATION_DEMAND,
  RAINFALL_PATTERNS,
  soilWaterYear,
} from "@/lib/earth-science/water-balance";

const COLORS = {
  precipitation: "var(--color-accent-cyan)",
  evapotranspiration: "var(--color-warning, #c3813c)",
  overflow: "var(--color-accent-violet)",
  storage: "var(--color-fg-primary)",
};
const METRIC_LABELS = [
  { label: "降水", color: COLORS.precipitation },
  { label: "实际蒸散", color: COLORS.evapotranspiration },
  { label: "溢流", color: COLORS.overflow },
  { label: "月末储水", color: COLORS.storage },
];

type RainfallPattern = (typeof RAINFALL_PATTERNS)[number]["id"];
type Year = ReturnType<typeof soilWaterYear>;

function YearChart({
  year,
  capacity,
  currentMonth,
}: {
  year: Year;
  capacity: number;
  currentMonth: number;
}) {
  const left = 45;
  const right = 465;
  const width = (right - left) / year.months.length;
  const monthX = (month: number) => left + (month - 0.5) * width;
  const fluxBase = 141;
  const storageBase = 255;
  const fluxMax = 180;
  const fluxY = (amount: number) => fluxBase - (amount / fluxMax) * 110;
  const storageY = (amount: number) => storageBase - (amount / capacity) * 78;
  const chartStorage = [
    `${left},${storageY(year.initialStorage)}`,
    ...year.months.map(({ month, end }) => `${monthX(month)},${storageY(end)}`),
  ].join(" ");

  return (
    <figure>
      <svg
        viewBox="0 0 490 296"
        className="bg-bg-elevated block w-full rounded-xl"
        role="img"
        aria-label={`全年水量图。图上方是每月降水、实际蒸散和溢流，下方是月末储水。当前查看 ${currentMonth} 月。`}
      >
        <rect
          x={monthX(currentMonth) - width / 2}
          y="23"
          width={width}
          height="251"
          fill="var(--color-fg-muted)"
          opacity="0.10"
        />
        <g fontSize="13" fill="var(--color-fg-secondary)" fontFamily="var(--font-mono)">
          <text x={left} y="20">
            月通量 / mm
          </text>
          {[0, 60, 120, 180].map((value) => (
            <g key={value}>
              <path
                d={`M ${left} ${fluxY(value)} H ${right}`}
                stroke="var(--color-border-subtle)"
              />
              <text x={left - 6} y={fluxY(value) + 4} textAnchor="end">
                {value}
              </text>
            </g>
          ))}
          <text x={left} y="166">
            月末储水 / mm
          </text>
          {[0, capacity].map((value) => (
            <g key={value}>
              <path
                d={`M ${left} ${storageY(value)} H ${right}`}
                stroke="var(--color-border-subtle)"
              />
              <text x={left - 6} y={storageY(value) + 4} textAnchor="end">
                {value}
              </text>
            </g>
          ))}
          {year.months.map(({ month }) => (
            <text key={month} x={monthX(month)} y="276" textAnchor="middle">
              {month}
            </text>
          ))}
          <text x={right} y="290" textAnchor="end">
            月份
          </text>
        </g>
        {year.months.map((row) => {
          const x = monthX(row.month);
          const afterEt = fluxY(row.evapotranspiration);
          const afterAll = fluxY(row.evapotranspiration + row.overflow);
          return (
            <g key={row.month}>
              <rect
                x={x - 10}
                y={fluxY(row.precipitation)}
                width="8"
                height={fluxBase - fluxY(row.precipitation)}
                fill={COLORS.precipitation}
              />
              <rect
                x={x + 2}
                y={afterEt}
                width="8"
                height={fluxBase - afterEt}
                fill={COLORS.evapotranspiration}
              />
              <rect
                x={x + 2}
                y={afterAll}
                width="8"
                height={afterEt - afterAll}
                fill={COLORS.overflow}
              />
            </g>
          );
        })}
        <polyline
          points={chartStorage}
          fill="none"
          stroke={COLORS.storage}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {year.months.map(({ month, end }) => (
          <circle
            key={month}
            cx={monthX(month)}
            cy={storageY(end)}
            r={month === currentMonth ? 4 : 2}
            fill={COLORS.storage}
          />
        ))}
      </svg>
      <figcaption className="text-fg-secondary mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
        {METRIC_LABELS.map(({ label, color }) => (
          <span key={label} className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-sm"
              style={{ background: color }}
              aria-hidden="true"
            />
            {label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

function RangeControl({
  label,
  min,
  max,
  value,
  unit,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  unit: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="text-fg-secondary block text-sm">
      <span className="flex justify-between gap-2">
        {label}
        <span className="text-fg-primary font-mono" aria-hidden="true">
          {value}
          {unit}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        aria-valuetext={`${value}${unit}`}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        className="accent-accent-gold h-9 w-full"
      />
    </label>
  );
}

export function WaterYearLab() {
  const [pattern, setPattern] = useState<RainfallPattern>("even");
  const [capacity, setCapacity] = useState(90);
  const [initialPercent, setInitialPercent] = useState(50);
  const [month, setMonth] = useState(1);
  const initial = Math.round((capacity * initialPercent) / 100);
  const scenarios = RAINFALL_PATTERNS.map((scenario) => ({
    ...scenario,
    result: soilWaterYear(scenario.months, EVAPOTRANSPIRATION_DEMAND, capacity, initial),
  }));
  const selected = scenarios.find((scenario) => scenario.id === pattern)!;
  const current = selected.result.months[month - 1]!;

  return (
    <div className="space-y-4">
      <p className="text-fg-secondary text-sm leading-relaxed">
        两种教学情景的全年总降水都是 {selected.result.precipitation}{" "}
        mm。切换雨量的分配方式，查看蒸散、溢流和储水如何变化。
      </p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="降雨情景">
        {scenarios.map((scenario) => (
          <button
            key={scenario.id}
            type="button"
            aria-pressed={scenario.id === selected.id}
            className="border-border-faint text-fg-secondary aria-pressed:text-fg-primary aria-pressed:border-fg-secondary aria-pressed:bg-bg-elevated min-h-10 rounded-lg border px-3 text-sm"
            onClick={() => setPattern(scenario.id)}
          >
            {scenario.label}
          </button>
        ))}
      </div>
      <YearChart year={selected.result} capacity={capacity} currentMonth={month} />
      <div className="grid gap-3 sm:grid-cols-3">
        <RangeControl
          label="储水上限"
          value={capacity}
          min={30}
          max={200}
          unit=" mm"
          onChange={setCapacity}
        />
        <RangeControl
          label="年初储水占上限"
          value={initialPercent}
          min={0}
          max={100}
          unit="%"
          onChange={setInitialPercent}
        />
        <RangeControl
          label="查看月份"
          value={month}
          min={1}
          max={12}
          unit=" 月"
          onChange={setMonth}
        />
      </div>
      <div className="bg-bg-elevated rounded-xl p-3 text-sm leading-relaxed" role="status">
        <p className="text-fg-primary font-medium">{month} 月水量账 / mm</p>
        <p className="text-fg-secondary mt-1">
          月初储水 {current.start} + 降水 {current.precipitation} = 实际蒸散{" "}
          {current.evapotranspiration} + 溢流 {current.overflow} + 月末储水 {current.end}。
        </p>
        <p className="text-fg-muted mt-1 text-xs">
          蒸散需求 {current.demand} mm，缺水时未满足 {current.demand - current.evapotranspiration}{" "}
          mm。
        </p>
      </div>
      <table className="border-border-faint text-fg-secondary w-full table-fixed border text-left text-xs sm:text-sm">
        <caption className="text-fg-primary mb-2 text-left font-medium">
          全年对照（mm，年初储水 {initial} mm）
        </caption>
        <thead className="text-fg-primary bg-bg-elevated">
          <tr>
            <th scope="col" className="p-2">
              降雨情景
            </th>
            <th scope="col" className="p-2">
              实际蒸散
            </th>
            <th scope="col" className="p-2">
              溢流
            </th>
            <th scope="col" className="p-2">
              年末储水
            </th>
          </tr>
        </thead>
        <tbody>
          {scenarios.map((scenario) => (
            <tr key={scenario.id} className="border-border-faint border-t">
              <th scope="row" className="text-fg-primary p-2 font-medium">
                {scenario.label}
              </th>
              <td className="p-2 font-mono tabular-nums">{scenario.result.evapotranspiration}</td>
              <td className="p-2 font-mono tabular-nums">{scenario.result.overflow}</td>
              <td className="p-2 font-mono tabular-nums">{scenario.result.finalStorage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
