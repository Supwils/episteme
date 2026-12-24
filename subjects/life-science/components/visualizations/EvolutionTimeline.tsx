"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { CAMBRIAN_BASE_MA, getAllEras, PERMIAN_END_MA } from "../../lib/eras";
import { assignTimelineLanes, timelinePosition } from "../../lib/timeline-events/chronology";
import { TIMELINE_EVENT_PARAM } from "../../lib/timeline-events/links";
import type { TimelinePreview } from "../../lib/timeline-events/types";

const CATEGORIES = [
  { id: "earth", label: "地球", color: "#df8f79" },
  { id: "microorganisms", label: "微生物", color: "#70a5e6" },
  { id: "animals", label: "动物", color: "#e7b46e" },
  { id: "plants", label: "植物", color: "#68b498" },
] as const;

const ERAS = getAllEras();
const ERA_COLORS = [
  "#df8f79",
  "#c98978",
  "#d1af71",
  "#78b49b",
  "#57a590",
  "#d39d6f",
  "#cfaf77",
  "#77bcb5",
];
const OLDEST_AGE = Math.max(...ERAS.map(({ startMYA }) => startMYA));
const TICKS = [OLDEST_AGE, 2500, 1000, CAMBRIAN_BASE_MA, PERMIAN_END_MA, 66, 10, 1, 0.1, 0.01, 0];
const BASE_WIDTH = 1840;
const CHART_PADDING = 64;
const AXIS_Y = 62;
const LANE_HEIGHT = 38;
const MIN_ZOOM = 50;
const MAX_ZOOM = 500;

type Category = TimelinePreview["category"];
type Selection = { id: string; source: "marker" | "picker" | "address" };

function categoryInfo(category: Category) {
  return CATEGORIES.find(({ id }) => id === category)!;
}

function timelineX(ageMa: number, width: number): number {
  return CHART_PADDING + timelinePosition(ageMa, OLDEST_AGE) * (width - CHART_PADDING * 2);
}

function tickLabel(ageMa: number): string {
  if (ageMa >= 100) return Number((ageMa / 100).toFixed(3)) + " 亿年";
  if (ageMa > 0) return ageMa * 100 + " 万年";
  return "至今";
}

export function EvolutionTimeline({ events }: { events: TimelinePreview[] }) {
  const [zoom, setZoom] = useState(100);
  const [category, setCategory] = useState<Category | null>(null);
  const [selection, setSelection] = useState<Selection | null>(null);
  const [focusedId, setFocusedId] = useState("");
  const viewport = useRef<HTMLDivElement>(null);
  const eventPicker = useRef<HTMLSelectElement>(null);
  const markerRefs = useRef(new Map<string, HTMLButtonElement>());
  const chartHeadingId = useId();
  const previewId = useId();

  const visible = category ? events.filter((event) => event.category === category) : events;
  const selectedId = selection?.id;
  const selected = visible.find((event) => event.id === selectedId);
  const width = (BASE_WIDTH * zoom) / 100;
  const positions = visible.flatMap((event) =>
    event.ageMa === null ? [] : [{ event, x: timelineX(event.ageMa, width) }]
  );
  const plotted = assignTimelineLanes(positions, LANE_HEIGHT).map(({ event, x, lane }) => ({
    event,
    x,
    y: AXIS_Y + (lane + 1) * LANE_HEIGHT,
  }));
  const height = Math.max(AXIS_Y + LANE_HEIGHT, ...plotted.map(({ y }) => y)) + 24;
  const keyboardId = plotted.some(({ event }) => event.id === focusedId)
    ? focusedId
    : plotted[0]?.event.id;

  useEffect(() => {
    function restoreSelection() {
      const id = new URLSearchParams(window.location.search).get(TIMELINE_EVENT_PARAM);
      const located = events.find((event) => event.id === id);
      setSelection(located ? { id: located.id, source: "address" } : null);
      if (located) {
        setFocusedId(located.id);
        setCategory((current) => (current === located.category ? current : null));
      }
    }
    restoreSelection();
    window.addEventListener("popstate", restoreSelection);
    return () => window.removeEventListener("popstate", restoreSelection);
  }, [events]);

  function updateSelection(next: Selection | null) {
    setSelection(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set(TIMELINE_EVENT_PARAM, next.id);
    else url.searchParams.delete(TIMELINE_EVENT_PARAM);
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
  }

  function changeCategory(next: Category | null) {
    setCategory(next);
    if (next && selected && selected.category !== next) updateSelection(null);
  }

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const last = plotted.length - 1;
    const nextIndex =
      event.key === "ArrowLeft"
        ? Math.max(0, index - 1)
        : event.key === "ArrowRight"
          ? Math.min(last, index + 1)
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (nextIndex === null) return;
    event.preventDefault();
    const target = plotted[nextIndex];
    if (target) markerRefs.current.get(target.event.id)?.focus();
  }

  function clearSelection() {
    const marker = selection?.source === "marker" ? markerRefs.current.get(selection.id) : null;
    updateSelection(null);
    (marker ?? eventPicker.current)?.focus();
  }

  const selectedAge = selected?.ageMa;
  useEffect(() => {
    const container = viewport.current;
    if (!container || selectedAge == null) return;
    container.scrollLeft = timelineX(selectedAge, width) - container.clientWidth / 2;
  }, [selectedAge, selectedId, width]);

  return (
    <div className="border-border-faint bg-bg-near min-w-0 border">
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4 p-4 sm:p-5">
        <div role="group" aria-label="事件类别" className="flex flex-wrap gap-1.5 sm:gap-2">
          <CategoryButton active={category === null} onClick={() => changeCategory(null)}>
            全部
          </CategoryButton>
          {CATEGORIES.map(({ id, label, color }) => (
            <CategoryButton key={id} active={id === category} onClick={() => changeCategory(id)}>
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
              {label}
            </CategoryButton>
          ))}
        </div>
        <label className="text-fg-secondary flex min-w-0 flex-1 flex-col gap-1 text-xs sm:max-w-xs">
          定位事件
          <select
            ref={eventPicker}
            className="border-border-faint bg-bg-deep text-fg-primary focus-visible:outline-accent-green h-9 w-full border px-2 text-sm focus-visible:outline-2"
            value={selected?.id ?? ""}
            onChange={(event) => {
              const id = event.target.value;
              updateSelection(id ? { id, source: "picker" } : null);
              if (id) setFocusedId(id);
            }}
          >
            <option value="">选择时间线事件</option>
            {visible.map((event) => (
              <option key={event.id} value={event.id}>
                {event.event + " · " + event.era}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-center gap-2">
          <ZoomButton
            label="缩小"
            disabled={zoom <= MIN_ZOOM}
            onClick={() => setZoom(Math.max(MIN_ZOOM, Math.round(zoom / 1.4)))}
          >
            −
          </ZoomButton>
          <input
            type="range"
            min={MIN_ZOOM}
            max={MAX_ZOOM}
            value={zoom}
            aria-label="时间线缩放"
            aria-valuetext={zoom + "%"}
            onChange={(event) => setZoom(Number(event.target.value))}
            className="accent-accent-green focus-visible:outline-accent-green hidden w-20 focus-visible:outline-2 sm:block"
          />
          <span
            className="text-fg-secondary w-9 text-center font-mono text-xs tabular-nums"
            aria-hidden="true"
          >
            {zoom}%
          </span>
          <ZoomButton
            label="放大"
            disabled={zoom >= MAX_ZOOM}
            onClick={() => setZoom(Math.min(MAX_ZOOM, Math.round(zoom * 1.4)))}
          >
            +
          </ZoomButton>
        </div>
      </div>

      <p
        id={chartHeadingId}
        className="text-fg-muted border-border-faint border-t px-4 py-2 text-xs sm:px-5"
      >
        年代从左到右。横向滚动浏览，越接近现在，等长时间在图中占得越宽。
      </p>
      <div
        ref={viewport}
        role="region"
        aria-label="演化年代图"
        aria-describedby={chartHeadingId}
        className="border-border-faint bg-bg-deep min-w-0 overflow-x-auto overscroll-x-contain border-y"
      >
        <div className="relative" style={{ width, height }}>
          <TimelineAxes width={width} height={height}>
            {plotted.map(({ event, x, y }) => (
              <line
                key={event.id}
                x1={x}
                x2={x}
                y1={AXIS_Y}
                y2={y}
                stroke={categoryInfo(event.category).color}
                strokeDasharray="2 3"
                strokeOpacity={selected?.id === event.id ? 0.9 : 0.38}
              />
            ))}
          </TimelineAxes>
          <div role="group" aria-label="时间线事件，可用左右方向键浏览">
            {plotted.map(({ event, x, y }, index) => {
              const active = selected?.id === event.id;
              const label = event.event + "，" + event.era;
              return (
                <button
                  key={event.id}
                  ref={(element) => {
                    if (element) markerRefs.current.set(event.id, element);
                    else markerRefs.current.delete(event.id);
                  }}
                  type="button"
                  tabIndex={event.id === keyboardId ? 0 : -1}
                  aria-label={label}
                  title={label}
                  aria-pressed={active}
                  onFocus={() => setFocusedId(event.id)}
                  onKeyDown={(keyboardEvent) => moveFocus(keyboardEvent, index)}
                  onClick={() =>
                    updateSelection(active ? null : { id: event.id, source: "marker" })
                  }
                  className={
                    "border-border-faint bg-bg-near focus-visible:outline-accent-green hover:border-accent-green/70 absolute flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 " +
                    (active ? "border-accent-green ring-accent-green/50 ring-2" : "")
                  }
                  style={{ left: x, top: y }}
                >
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: categoryInfo(event.category).color }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <span role="status" className="sr-only">
        {selected ? selected.event + "，" + selected.era : ""}
      </span>
      {selected ? (
        <EventPreview event={selected} headingId={previewId} onClose={clearSelection} />
      ) : null}
    </div>
  );
}

function TimelineAxes({
  width,
  height,
  children,
}: {
  width: number;
  height: number;
  children: ReactNode;
}) {
  const ticks: { x: number; label: string }[] = [];
  for (const age of TICKS) {
    const x = timelineX(age, width);
    if (age === 0 || x - (ticks.at(-1)?.x ?? -Infinity) > 55) {
      ticks.push({ x, label: tickLabel(age) });
    }
  }
  return (
    <svg
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
      width={width}
      height={height}
    >
      {ERAS.map(({ id, name, startMYA, endMYA }, index) => {
        const x = timelineX(startMYA, width);
        const bandWidth = timelineX(endMYA, width) - x;
        return (
          <g key={id}>
            <rect
              x={x}
              width={bandWidth}
              height={height}
              fill={ERA_COLORS[index]}
              fillOpacity={0.09}
            />
            <line
              x1={x}
              x2={x}
              y1={0}
              y2={height}
              stroke={ERA_COLORS[index]}
              strokeOpacity={0.25}
            />
            {bandWidth >= 48 && (
              <text
                x={x + bandWidth / 2}
                y={22}
                fontSize={11}
                textAnchor="middle"
                className="fill-fg-secondary"
              >
                {name}
              </text>
            )}
          </g>
        );
      })}
      <line
        x1={CHART_PADDING}
        x2={width - CHART_PADDING}
        y1={AXIS_Y}
        y2={AXIS_Y}
        className="stroke-fg-muted/60"
      />
      {ticks.map(({ x, label }) => (
        <g key={label}>
          <line x1={x} x2={x} y1={AXIS_Y - 4} y2={AXIS_Y + 4} className="stroke-fg-muted" />
          <text
            x={x}
            y={AXIS_Y - 10}
            textAnchor="middle"
            fontSize={10}
            className="fill-fg-secondary"
          >
            {label}
          </text>
        </g>
      ))}
      {children}
    </svg>
  );
}

function CategoryButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        "focus-visible:outline-accent-green flex min-h-11 items-center gap-1.5 border px-2 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-2.5 " +
        (active
          ? "border-accent-green/60 bg-accent-green/10 text-fg-primary"
          : "border-border-faint text-fg-secondary hover:text-fg-primary")
      }
    >
      {children}
    </button>
  );
}

function ZoomButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="border-border-faint text-fg-secondary hover:text-fg-primary focus-visible:outline-accent-green size-9 border text-lg focus-visible:outline-2 disabled:opacity-35"
    >
      {children}
    </button>
  );
}

function EventPreview({
  event,
  headingId,
  onClose,
}: {
  event: TimelinePreview;
  headingId: string;
  onClose: () => void;
}) {
  const { label, color } = categoryInfo(event.category);
  return (
    <section aria-labelledby={headingId} className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-fg-secondary flex flex-wrap items-center gap-2 text-xs">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            {label} · {event.era}
          </p>
          <h3 id={headingId} className="font-display text-fg-primary mt-2 text-lg font-semibold">
            {event.event}
          </h3>
        </div>
        <button
          type="button"
          aria-label="关闭事件预览"
          onClick={onClose}
          className="text-fg-muted hover:text-fg-primary focus-visible:outline-accent-green flex size-9 shrink-0 items-center justify-center text-xl focus-visible:outline-2"
        >
          ×
        </button>
      </div>
      <p className="text-fg-secondary mt-2 text-sm leading-relaxed">{event.detail}</p>
      {event.keyFigures.length > 0 && (
        <p className="text-fg-muted mt-2 text-xs">{event.keyFigures.join(" · ")}</p>
      )}
      <Link
        href={"/life-science/timeline/" + event.id}
        className="text-accent-green focus-visible:outline-accent-green mt-3 inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline focus-visible:outline-2"
      >
        阅读事件详情{" "}
        <span aria-hidden="true" className="ml-1">
          →
        </span>
      </Link>
    </section>
  );
}
