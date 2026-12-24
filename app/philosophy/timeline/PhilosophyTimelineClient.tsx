"use client";

import { useState } from "react";
import { TimelineCard } from "@/subjects/philosophy/components/timeline/TimelineCard";
import {
  ERA_LABELS,
  ERA_ORDER,
  ERA_RANGES,
  TIMELINE,
  type TimelineEra,
} from "@/subjects/philosophy/lib/timeline-data";

const FILTER_CLASS =
  "border-border-subtle text-fg-secondary hover:border-brass aria-pressed:border-brass aria-pressed:text-fg-primary min-h-11 border px-4 text-sm transition-colors";

export default function PhilosophyTimelineClient() {
  const [activeEra, setActiveEra] = useState<TimelineEra | null>(null);
  const [activeFigure, setActiveFigure] = useState<string | null>(null);

  const groups = ERA_ORDER.filter((era) => !activeEra || era === activeEra)
    .map((era) => ({
      era,
      events: TIMELINE.filter(
        (event) => event.era === era && (!activeFigure || event.figures.includes(activeFigure))
      ),
    }))
    .filter((group) => group.events.length > 0);

  function toggleFigure(name: string) {
    setActiveFigure((current) => (current === name ? null : name));
  }

  function clearFilters() {
    setActiveEra(null);
    setActiveFigure(null);
  }

  return (
    <>
      <div
        data-script-only
        role="group"
        aria-label="按时代筛选"
        className="mb-8 flex flex-wrap items-center gap-2"
      >
        {ERA_ORDER.map((era) => (
          <button
            key={era}
            type="button"
            aria-pressed={activeEra === era}
            onClick={() => setActiveEra((current) => (current === era ? null : era))}
            className={FILTER_CLASS}
          >
            {era}
          </button>
        ))}
        {activeFigure && (
          <span className="text-fg-secondary px-2 text-sm">只看：{activeFigure}</span>
        )}
        {(activeEra || activeFigure) && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-brass-ink min-h-11 px-2 text-sm underline underline-offset-4"
          >
            清除筛选
          </button>
        )}
      </div>

      {groups.length === 0 && (
        <p className="text-fg-secondary py-12 text-base">这个时代没有匹配的事件。</p>
      )}

      {groups.map(({ era, events }) => (
        <section key={era} className="mb-12">
          <div className="border-border-subtle mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b pb-3">
            <h2 className="font-display text-fg-primary text-xl font-semibold">
              {ERA_LABELS[era]}
            </h2>
            <span className="text-fg-secondary text-sm">
              {ERA_RANGES[era]} · {events.length} 件
            </span>
          </div>
          <ol className="before:bg-border-strong relative mx-auto max-w-4xl list-none p-0 before:absolute before:inset-y-0 before:left-4 before:w-px md:before:left-1/2">
            {events.map((event, index) => (
              <TimelineCard
                key={`${event.year}-${event.title}`}
                event={event}
                side={index % 2 === 0 ? "left" : "right"}
                onFigureClick={toggleFigure}
                activeFigure={activeFigure}
              />
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}
