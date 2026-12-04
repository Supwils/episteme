"use client";

import { useState, useSyncExternalStore } from "react";
import {
  CHART_SPAN_MA,
  GEOLOGIC_CHART_URL,
  GEOLOGIC_CHART_VERSION,
  GEOLOGIC_EONS,
  formatGeologicBoundary,
  geologicDuration,
  type GeologicUnit,
} from "@/lib/earth-science/geologic-time";

const RANKS = ["宙", "代", "纪", "世"] as const;
const DISPLAY = { maximumSignificantDigits: 3 } as const;
const subscribeToHydration = () => () => undefined;
const hydratedSnapshot = () => true;
const serverSnapshot = () => false;

function percent(value: number) {
  return `${(value * 100).toLocaleString("en-US", DISPLAY)}%`;
}

function durationText(ma: number) {
  return ma < 0.1
    ? `${Math.round(ma * 1e6).toLocaleString("en-US")} 年`
    : `${ma.toLocaleString("en-US", DISPLAY)} 百万年`;
}

type ScaleRow = {
  group: readonly GeologicUnit[];
  parent?: GeologicUnit;
  current?: GeologicUnit;
};

function visibleScales(path: readonly string[]): ScaleRow[] {
  const rows: ScaleRow[] = [];
  let group: readonly GeologicUnit[] | undefined = GEOLOGIC_EONS;
  let parent: GeologicUnit | undefined;

  for (let index = 0; group?.length; index += 1) {
    const current: GeologicUnit | undefined = group.find((unit) => unit.id === path[index]);
    rows.push({ group, parent, current });
    parent = current;
    group = current?.children;
  }
  return rows;
}

function GeologicScaleRow({
  row: { group, parent, current },
  rank,
  ready,
  onSelect,
}: {
  row: ScaleRow;
  rank: string;
  ready: boolean;
  onSelect: (id: string) => void;
}) {
  const length = parent ? geologicDuration(parent) : CHART_SPAN_MA;
  const origin = parent?.older ?? group[0]!.older;
  const end = parent?.younger ?? group[group.length - 1]!.younger;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-fg-primary text-sm font-medium">
          {parent ? `放大 ${parent.label}` : "地球年代全尺度"}
        </span>
        <label className="text-fg-secondary flex items-center gap-2 text-xs">
          {rank}
          <select
            aria-label={`选择${rank}`}
            value={current?.id ?? ""}
            disabled={!ready}
            onChange={(event) => onSelect(event.currentTarget.value)}
            className="border-border-subtle bg-bg-elevated text-fg-primary min-h-9 min-w-24 rounded-md border px-2 text-sm"
          >
            {parent && <option value="">选择{rank}</option>}
            {group.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div
        className="relative h-9 overflow-hidden rounded-md"
        role="group"
        aria-label={`${parent?.label ?? "全部"}按实际时长绘制`}
      >
        {group.map((unit) => {
          const lengthFraction = geologicDuration(unit) / length;
          const isCurrent = current?.id === unit.id;
          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => onSelect(unit.id)}
              aria-pressed={isCurrent}
              aria-label={`${unit.label}，占这一行 ${percent(lengthFraction)}`}
              title={unit.label}
              className="geologic-time-scale__segment absolute inset-y-0 overflow-hidden text-center text-xs font-semibold text-[#212319]"
              style={{
                left: `${(100 * (origin.ma - unit.older.ma)) / length}%`,
                width: `${100 * lengthFraction}%`,
                backgroundColor: unit.color,
                boxShadow: isCurrent ? "inset 0 0 0 2px #212319" : "inset -1px 0 #21231955",
              }}
            >
              {lengthFraction >= 0.12 && unit.label}
            </button>
          );
        })}
      </div>
      <div className="text-fg-secondary flex justify-between gap-2 font-mono text-xs">
        <span>{formatGeologicBoundary(origin)}</span>
        <span>{formatGeologicBoundary(end)}</span>
      </div>
    </div>
  );
}

export function GeologicTimeScale() {
  const [path, setPath] = useState<readonly string[]>(["phanerozoic"]);
  // A native select can update its value before React can expand the next row.
  const ready = useSyncExternalStore(subscribeToHydration, hydratedSnapshot, serverSnapshot);
  const rows = visibleScales(path);
  const activeRow = rows[path.length - 1]!;
  const active = activeRow.current!;
  const duration = geologicDuration(active);

  return (
    <figure className="border-border-faint bg-bg-near my-8 overflow-hidden rounded-xl border">
      <figcaption className="border-border-faint border-b px-4 py-3 sm:px-6">
        <p className="text-fg-primary font-semibold">地质年代交互时间尺</p>
        <p className="text-fg-secondary mt-1 text-xs leading-relaxed">
          每行的宽度对应本行时间范围。用色带或下拉框选择一个时期，逐级比较时长。
        </p>
      </figcaption>

      <div className="space-y-5 px-4 py-5 sm:px-6">
        {rows.map((row, level) => (
          <GeologicScaleRow
            key={row.parent?.id ?? "chart"}
            row={row}
            rank={RANKS[level]!}
            ready={ready}
            onSelect={(id) => {
              if (id !== path[level]) {
                setPath(id ? [...path.slice(0, level), id] : path.slice(0, level));
              }
            }}
          />
        ))}
      </div>

      <div className="border-border-faint border-t px-4 py-5 sm:px-6">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <h3 className="text-fg-primary text-lg font-semibold">{active.label}</h3>
          <span className="text-fg-secondary text-xs">{active.english}</span>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
          <div>
            <dt className="text-fg-secondary">起点</dt>
            <dd className="text-fg-primary mt-1 font-mono">
              {formatGeologicBoundary(active.older)}
            </dd>
          </div>
          <div>
            <dt className="text-fg-secondary">终点</dt>
            <dd className="text-fg-primary mt-1 font-mono">
              {formatGeologicBoundary(active.younger)}
            </dd>
          </div>
          <div>
            <dt className="text-fg-secondary">历时约</dt>
            <dd className="text-fg-primary mt-1 font-mono">{durationText(duration)}</dd>
          </div>
          <div>
            <dt className="text-fg-secondary">占年代表总时长</dt>
            <dd className="text-fg-primary mt-1 font-mono">{percent(duration / CHART_SPAN_MA)}</dd>
          </div>
        </dl>
        {active.note && (
          <p className="text-fg-secondary mt-3 text-sm leading-relaxed">{active.note}</p>
        )}
      </div>

      <p className="text-fg-secondary border-border-faint border-t px-4 py-3 text-xs leading-relaxed sm:px-6">
        Ma 表示距今百万年。数字年龄是边界年代的估计值，部分界线由正式指定的剖面定位。数据来自{" "}
        <a href={GEOLOGIC_CHART_URL} className="text-accent-gold underline underline-offset-4">
          ICS 国际年代地层表 {GEOLOGIC_CHART_VERSION}
        </a>
        。
      </p>
    </figure>
  );
}
