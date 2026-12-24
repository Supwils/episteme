"use client";

import { useState } from "react";
import { STARS, type Star, type StarRegion } from "./hr-data";
import { equivalentRadius } from "./hr-model";
import { HRPlot, tempToColor } from "./HRPlot";

const REGIONS: Readonly<Record<StarRegion, string>> = {
  "main-sequence": "主序星",
  "red-giant": "红巨星",
  supergiant: "超巨星",
  "white-dwarf": "白矮星",
};
const FILTERS = Object.entries(REGIONS) as [StarRegion, string][];
const SUN = STARS.find((star) => star.id === "sun")!;
const SELECT_STYLE =
  "border-border-subtle bg-bg-elevated text-fg-primary min-h-11 w-full min-w-0 rounded-lg border px-2 text-sm";

function formatValue(value: number) {
  return Number(value.toPrecision(3)).toLocaleString("en-US", { maximumFractionDigits: 7 });
}

function StarDetail({ star }: { star: Star }) {
  const values = [
    ["有效温度", `${star.temperature.toLocaleString("en-US")} K`],
    ["光度", `${formatValue(star.luminosity)} L☉`],
    ["质量", `${formatValue(star.mass)} M☉`],
    [star.radiusLabel ?? "文献半径", `${formatValue(star.radius)} R☉`],
    ["球面等效半径", `${formatValue(equivalentRadius(star.temperature, star.luminosity))} R☉`],
    ["光谱类型", star.spectralClass],
  ];

  return (
    <section className="border-border-faint bg-bg-near rounded-xl border p-4 sm:p-5">
      <header className="mb-3 flex items-baseline gap-2">
        <span
          className="size-2.5 shrink-0 self-center rounded-full"
          style={{ background: tempToColor(star.temperature) }}
          aria-hidden="true"
        />
        <h3 className="text-fg-primary text-lg font-semibold">{star.nameCn}</h3>
        <p className="text-fg-secondary text-xs">
          {star.nameEn} · {REGIONS[star.region]}
        </p>
      </header>
      <dl className="grid grid-cols-2 gap-3">
        {values.map(([label, value]) => (
          <div key={label}>
            <dt className="text-fg-muted text-xs">{label}</dt>
            <dd className="text-fg-primary mt-1 font-mono text-sm">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-fg-secondary mt-4 text-sm leading-relaxed">{star.description}</p>
      {star.parameterNote && (
        <p className="text-fg-muted mt-2 text-xs leading-relaxed">{star.parameterNote}</p>
      )}
      <a
        className="text-accent-blue mt-3 inline-block text-xs underline underline-offset-4"
        href={star.source}
        target="_blank"
        rel="noopener noreferrer"
      >
        {star.nameCn}的参数来源
      </a>
    </section>
  );
}

function Comparison({ selected, reference }: { selected: Star; reference: Star }) {
  const selectedRadius = equivalentRadius(selected.temperature, selected.luminosity);
  const referenceRadius = equivalentRadius(reference.temperature, reference.luminosity);
  const rows = [
    ["有效温度 / K", selected.temperature, reference.temperature],
    ["光度 / L☉", selected.luminosity, reference.luminosity],
    ["球面等效半径 / R☉", selectedRadius, referenceRadius],
  ] as const;

  return (
    <section className="border-border-faint bg-bg-near mt-3 rounded-xl border p-4 sm:p-5">
      <table className="w-full table-fixed text-left text-xs sm:text-sm">
        <caption className="text-fg-primary mb-3 text-left text-sm font-semibold">
          两颗恒星的参数
        </caption>
        <thead className="text-fg-secondary">
          <tr>
            <th scope="col" className="w-2/5 pr-1 pb-2 font-normal">
              属性
            </th>
            <th scope="col" className="pr-1 pb-2">
              {selected.nameCn}
            </th>
            <th scope="col" className="pb-2">
              {reference.nameCn}
            </th>
          </tr>
        </thead>
        <tbody className="text-fg-primary">
          {rows.map(([label, first, second]) => (
            <tr key={label} className="border-border-faint border-t">
              <th className="py-2 pr-1 font-normal" scope="row">
                {label}
              </th>
              <td className="py-2 pr-1 font-mono">{formatValue(first)}</td>
              <td className="py-2 font-mono">{formatValue(second)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-fg-secondary mt-2 text-xs leading-relaxed" role="status">
        {selected.nameCn}的球面等效半径是{reference.nameCn}的{" "}
        {formatValue(selectedRadius / referenceRadius)} 倍。
      </p>
    </section>
  );
}

export function HRDiagram() {
  const [region, setRegion] = useState<StarRegion | null>(null);
  const [selected, setSelected] = useState(SUN);
  const [comparison, setComparison] = useState<Star | null>(null);
  const [showRadius, setShowRadius] = useState(true);
  const visibleStars = region ? STARS.filter((star) => star.region === region) : STARS;

  function selectStar(star: Star) {
    if (star.id === comparison?.id) setComparison(selected);
    setSelected(star);
  }

  function filter(next: StarRegion | null) {
    setRegion(next);
    if (next && selected.region !== next) {
      const firstVisible = STARS.find((star) => star.region === next);
      if (firstVisible) selectStar(firstVisible);
    }
  }

  return (
    <section className="border-border-faint bg-bg-near w-full rounded-2xl border p-4 sm:p-6">
      <header className="mb-5">
        <h2 className="text-fg-primary mb-2 text-2xl font-bold">赫罗图</h2>
        <p className="text-fg-secondary max-w-2xl text-sm leading-relaxed">
          横轴向右降温，纵轴向上增亮。图中的每个圆点是一颗恒星，按文献中的有效温度与总光度定位。
        </p>
      </header>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="按恒星类型筛选">
        {([[null, "全部恒星"], ...FILTERS] as const).map(([value, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => filter(value)}
            aria-pressed={region === value}
            className="border-border-faint text-fg-secondary aria-pressed:border-fg-secondary aria-pressed:bg-bg-elevated aria-pressed:text-fg-primary min-h-11 rounded-full border px-3 text-xs font-medium"
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <figure className="min-w-0">
          <div className="bg-bg-elevated rounded-xl">
            <HRPlot
              stars={visibleStars}
              selected={selected}
              comparison={comparison}
              radiusGuides={showRadius}
              onSelect={selectStar}
            />
          </div>
          <label className="text-fg-primary mt-2 flex min-h-11 w-fit cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showRadius}
              onChange={(event) => setShowRadius(event.currentTarget.checked)}
            />
            显示等半径线
          </label>
          <figcaption className="text-fg-secondary text-xs leading-relaxed">
            浅色阴影标出主序带和红巨星的大致范围。实圈是所选恒星，虚圈是对照恒星。虚斜线上的点具有相同的球面等效半径。
          </figcaption>
        </figure>
        <div className="min-w-0">
          <div className="mb-3 grid gap-2 sm:grid-cols-2">
            <label className="text-fg-secondary block min-w-0 text-xs">
              <span className="mb-1 block">查看恒星</span>
              <select
                className={SELECT_STYLE}
                value={selected.id}
                onChange={(event) => {
                  const star = visibleStars.find((entry) => entry.id === event.currentTarget.value);
                  if (star) selectStar(star);
                }}
              >
                {visibleStars.map((star) => (
                  <option key={star.id} value={star.id}>
                    {star.nameCn}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-fg-secondary block min-w-0 text-xs">
              <span className="mb-1 block">对照恒星</span>
              <select
                className={SELECT_STYLE}
                value={comparison?.id ?? ""}
                onChange={(event) =>
                  setComparison(
                    STARS.find((entry) => entry.id === event.currentTarget.value) ?? null
                  )
                }
              >
                <option value="">无对照</option>
                {STARS.filter((star) => star.id !== selected.id).map((star) => (
                  <option key={star.id} value={star.id}>
                    {star.nameCn}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <StarDetail star={selected} />
          {comparison && <Comparison selected={selected} reference={comparison} />}
        </div>
      </div>
    </section>
  );
}
