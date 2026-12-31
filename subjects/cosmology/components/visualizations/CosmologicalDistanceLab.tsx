"use client";

import { useEffect, useRef, useState } from "react";
import {
  cosmologicalDistances,
  EXAMPLE_REDSHIFT,
  LAB_COSMOLOGY,
  MAX_LAB_REDSHIFT,
} from "./cosmological-distance";
import {
  buildRedshiftLabUrl,
  DEFAULT_REDSHIFT_LAB_STATE,
  readRedshiftLabState,
  type DistanceMode,
} from "./redshift-lab-state";

const PLOT = { left: 48, top: 17, right: 388, bottom: 173 };
const SAMPLES = Array.from({ length: 81 }, (_, index) => {
  const z = (index * MAX_LAB_REDSHIFT) / 80;
  return { z, ...cosmologicalDistances(z) };
});

const METRICS = {
  angular: {
    key: "angularDiameterMpc",
    name: "角直径距离",
    description: "用横向物理尺寸与张角换算",
    chartMax: 2,
  },
  comoving: {
    key: "comovingMpc",
    name: "共动距离",
    description: "以今天的尺度量同一对共动位置",
    chartMax: 10,
  },
  luminosity: {
    key: "luminosityMpc",
    name: "光度距离",
    description: "联系天体总光度与收到的总通量",
    chartMax: 100,
  },
} as const;
type Metric = (typeof METRICS)[DistanceMode];
const DISTANCE_MODES = ["angular", "comoving", "luminosity"] as const;
const choiceClass =
  "border-border-subtle text-fg-secondary aria-pressed:border-fg-secondary aria-pressed:bg-bg-elevated aria-pressed:text-fg-primary min-h-11 border px-3 text-sm";

function distanceText(mpc: number) {
  return mpc >= 1000 ? `${(mpc / 1000).toFixed(2)} Gpc` : `${mpc.toFixed(1)} Mpc`;
}

function DistancePlot({
  redshift,
  metric,
  selected,
}: {
  redshift: number;
  metric: Metric;
  selected: number;
}) {
  const x = (z: number) => PLOT.left + (z / MAX_LAB_REDSHIFT) * (PLOT.right - PLOT.left);
  const y = (gpc: number) => PLOT.bottom - (gpc / metric.chartMax) * (PLOT.bottom - PLOT.top);
  const color = "var(--color-accent-blue, #699dbe)";
  const curve = SAMPLES.map(
    (sample, index) =>
      `${index === 0 ? "M" : "L"} ${x(sample.z).toFixed(3)} ${y(sample[metric.key] / 1000).toFixed(3)}`
  ).join(" ");
  return (
    <svg
      viewBox="0 0 402 210"
      className="bg-bg-elevated block h-auto w-full"
      role="img"
      aria-label={`${metric.name}随红移变化。z = ${redshift.toFixed(2)} 时：${distanceText(selected)}。`}
    >
      <g stroke="var(--color-border-subtle)">
        {[0, 1, 2, 3, 4].map((tick) => (
          <line
            key={tick}
            x1={PLOT.left}
            x2={PLOT.right}
            y1={y((metric.chartMax * tick) / 4)}
            y2={y((metric.chartMax * tick) / 4)}
          />
        ))}
      </g>
      <g fill="var(--color-fg-secondary)" fontSize="10.5">
        {[0, 1, 2, 3, 4].map((tick) => {
          const value = (metric.chartMax * tick) / 4;
          return (
            <text key={tick} x={PLOT.left - 6} y={y(value) + 3} textAnchor="end">
              {value}
            </text>
          );
        })}
        {[0, 2, 4, 6, 8].map((tick) => (
          <text key={tick} x={x(tick)} y={PLOT.bottom + 15} textAnchor="middle">
            {tick}
          </text>
        ))}
        <text x="10" y="12">
          Gpc
        </text>
        <text x={(PLOT.left + PLOT.right) / 2} y="204" textAnchor="middle">
          红移 z
        </text>
      </g>
      <path d={curve} fill="none" stroke={color} strokeWidth="2.6" />
      <line
        x1={x(redshift)}
        x2={x(redshift)}
        y1={y(selected / 1000)}
        y2={PLOT.bottom}
        stroke={color}
        strokeDasharray="3 3"
      />
      <circle
        cx={x(redshift)}
        cy={y(selected / 1000)}
        r="4.5"
        fill="var(--color-bg-elevated)"
        stroke={color}
        strokeWidth="2"
      />
    </svg>
  );
}

export function CosmologicalDistanceLab() {
  const [selection, setSelection] = useState(DEFAULT_REDSHIFT_LAB_STATE);
  const [shareResult, setShareResult] = useState<{ url: string; copied: boolean } | null>(null);
  const lastShare = useRef(0);
  const { redshift, mode } = selection;
  const metric = METRICS[mode];
  const distances = cosmologicalDistances(redshift);

  useEffect(() => {
    function restore() {
      setSelection(readRedshiftLabState(new URLSearchParams(window.location.search)));
      setShareResult(null);
      lastShare.current += 1;
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function select(update: Partial<typeof selection>) {
    lastShare.current += 1;
    setShareResult(null);
    setSelection((previous) => ({ ...previous, ...update }));
  }

  async function share() {
    const attempt = ++lastShare.current;
    const url = buildRedshiftLabUrl(window.location.href, selection);
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
    let copied = false;
    try {
      await navigator.clipboard.writeText(url.href);
      copied = true;
    } catch {
      // Keep the same URL available for manual copying.
    }
    if (attempt === lastShare.current) setShareResult({ url: url.href, copied });
  }

  return (
    <section
      className="border-border-faint bg-bg-near scroll-mt-28 border p-4 sm:p-6"
      id="redshift-distances"
    >
      <h2 className="text-fg-primary text-xl font-semibold">同一个红移，三种距离</h2>
      <p className="text-fg-secondary mt-2 text-sm leading-relaxed">
        调整红移 z，比较同一光源的三种距离和光从发出到今天经过的时间。 这里采用空间平坦的 ΛCDM，H₀ ={" "}
        {LAB_COSMOLOGY.hubbleKmPerSecondPerMpc} km/s/Mpc、Ωₘ = {LAB_COSMOLOGY.matterFraction}
        ，忽略辐射项。
      </p>
      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-10">
        <div>
          <label className="text-fg-primary mt-4 grid gap-2 text-sm">
            <span className="flex justify-between gap-2">
              <span>红移 z</span>
              <span className="font-mono">{redshift.toFixed(2)}</span>
            </span>
            <input
              className="min-h-11 w-full accent-current"
              type="range"
              min="0"
              max={MAX_LAB_REDSHIFT}
              step="0.01"
              aria-label="红移 z"
              aria-valuetext={redshift.toFixed(2)}
              value={redshift}
              onChange={(event) => select({ redshift: event.currentTarget.valueAsNumber })}
            />
          </label>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="红移示例">
            {[0.05, 1.6, EXAMPLE_REDSHIFT, 6].map((z) => (
              <button
                key={z}
                type="button"
                aria-pressed={z === redshift}
                onClick={() => select({ redshift: z })}
                className={`${choiceClass} tabular-nums`}
              >
                z = {z}
              </button>
            ))}
          </div>
          <fieldset className="mt-4 mb-3 flex flex-wrap gap-2">
            <legend className="text-fg-secondary mb-2 text-sm">图中距离</legend>
            {DISTANCE_MODES.map((distanceMode) => (
              <button
                key={distanceMode}
                type="button"
                aria-pressed={distanceMode === mode}
                onClick={() => select({ mode: distanceMode })}
                className={choiceClass}
              >
                {METRICS[distanceMode].name}
              </button>
            ))}
          </fieldset>
        </div>
        <figure>
          <DistancePlot redshift={redshift} metric={metric} selected={distances[metric.key]} />
          <figcaption className="text-fg-secondary mt-2 text-sm leading-relaxed">
            切换纵轴可分别读取三种距离。用角直径距离对比 z = 1.6 与 z = 6，观察它在远处如何回落。
          </figcaption>
        </figure>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
        {Object.values(METRICS).map(({ key, name, description }) => (
          <div key={key} className="border-border-subtle border-t pt-3">
            <dt className="text-fg-secondary text-sm">{name}</dt>
            <dd className="text-fg-primary my-1 text-sm font-semibold tabular-nums">
              {distanceText(distances[key])}
            </dd>
            <dd className="text-fg-secondary text-sm leading-relaxed">{description}</dd>
          </div>
        ))}
        <div className="border-border-subtle border-t pt-3">
          <dt className="text-fg-secondary text-sm">回溯时间</dt>
          <dd className="text-fg-primary my-1 text-sm font-semibold tabular-nums">
            {distances.lookbackGyr.toFixed(2)} Gyr
          </dd>
          <dd className="text-fg-secondary text-sm leading-relaxed">从光发出到今天的时间</dd>
        </div>
      </dl>
      <p className="text-fg-secondary mt-3 text-sm leading-relaxed">
        {redshift === 0
          ? "z = 0 时，这个模型里的三种距离都为零。"
          : `同一光源的光度距离是角直径距离的 (1 + z)² = ${((1 + redshift) ** 2).toFixed(2)} 倍。`}
      </p>
      <button
        type="button"
        onClick={() => void share()}
        className="text-fg-primary hover:text-fg-primary mt-2 min-h-11 text-sm underline underline-offset-4"
      >
        复制当前参数链接
      </button>
      <span role="status" className="text-fg-secondary ml-2 text-sm">
        {shareResult && (shareResult.copied ? "已复制链接" : "可手动复制链接")}
      </span>
      {shareResult && !shareResult.copied && (
        <input
          aria-label="当前参数链接"
          type="text"
          readOnly
          value={shareResult.url}
          onFocus={(event) => event.currentTarget.select()}
          className="border-border-subtle bg-bg-elevated text-fg-primary mt-2 block min-h-11 w-full rounded border px-2 text-sm"
        />
      )}
    </section>
  );
}
