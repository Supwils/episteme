"use client";

import { useId, useState } from "react";

const referenceTemperature = 4;
const scaleMax = 0.3;

function volume(temperature: number) {
  // NIST GLP 10, Eq. 1: invert kg/m³ and convert the volume of 1 kg to mL.
  const correction =
    ((temperature - 3.983035) ** 2 * (temperature + 301.797)) /
    (522528.9 * (temperature + 69.34881));
  return 1_000_000 / (999.97495 * (1 - correction));
}

const referenceVolume = volume(referenceTemperature);
const chartX = (temperature: number) => 22 + temperature * 20;
const chartY = (difference: number) => 88 - (difference / scaleMax) * 72;
const curve = Array.from({ length: 41 }, (_, index) => {
  const temperature = index / 4;
  return `${chartX(temperature)},${chartY(volume(temperature) - referenceVolume).toFixed(2)}`;
}).join(" ");

export default function WaterDensityControls() {
  const [temperature, setTemperature] = useState(referenceTemperature);
  const controlId = useId();
  const difference = volume(temperature) - referenceVolume;

  return (
    <div className="grid gap-[0.35rem] text-[0.86rem] tabular-nums">
      <svg
        className="block max-h-52 w-full bg-[var(--color-bg-raised,var(--color-bg-panel))]"
        viewBox="0 0 246 110"
        aria-hidden="true"
      >
        <path d="M22 16V88H222" stroke="currentColor" fill="none" opacity=".55" />
        <polyline points={curve} stroke="var(--exhibit-accent)" strokeWidth="2.4" fill="none" />
        <line
          x1={chartX(temperature)}
          x2={chartX(temperature)}
          y1={chartY(difference)}
          y2="88"
          stroke="currentColor"
          opacity=".6"
          strokeDasharray="2 3"
        />
        <circle
          cx={chartX(temperature)}
          cy={chartY(difference)}
          r="4.5"
          fill="var(--exhibit-accent)"
          stroke="currentColor"
        />
        <g fontSize="10" fill="currentColor">
          <text x="21" y="12">
            0.30 mL
          </text>
          <text x="22" y="104">
            0℃
          </text>
          <text x="102" y="104" textAnchor="middle">
            4℃
          </text>
          <text x="222" y="104" textAnchor="end">
            10℃
          </text>
        </g>
      </svg>
      <label htmlFor={controlId}>液态纯水温度 · {temperature.toFixed(1)}℃</label>
      <input
        id={controlId}
        type="range"
        className="min-h-11 w-full accent-[var(--exhibit-accent)]"
        min="0"
        max="10"
        step="0.1"
        value={temperature}
        aria-valuetext={`${temperature.toFixed(1)} 摄氏度`}
        onChange={(event) => setTemperature(Number(event.currentTarget.value))}
      />
      <output htmlFor={controlId} className="font-[650]">
        相对 4℃，每千克的体积增加 {difference.toFixed(3)} mL
      </output>
    </div>
  );
}
