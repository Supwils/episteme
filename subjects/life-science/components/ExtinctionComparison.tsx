"use client";

import Link from "next/link";
import { useState } from "react";
import { BIG_FIVE_ESTIMATES, PERMIAN_LOSS_REESTIMATE } from "../lib/extinctions";
import type { ExtinctionEvent } from "../lib/types";

const METRICS = [
  { id: "speciesLostPercent", label: "物种损失" },
  { id: "generaLostPercent", label: "属的损失" },
] as const;

type Metric = (typeof METRICS)[number]["id"];
type ComparisonEvent = Pick<
  ExtinctionEvent,
  | "id"
  | "name"
  | "dateDisplay"
  | "speciesLostPercent"
  | "generaLostPercent"
  | "description"
  | "accent"
>;

export function ExtinctionComparison({ events }: { events: ComparisonEvent[] }) {
  const [metric, setMetric] = useState<Metric>("speciesLostPercent");

  return (
    <section aria-labelledby="extinction-comparison-title" className="mb-12 sm:mb-16">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <h2
          id="extinction-comparison-title"
          className="font-display text-fg-primary text-xl font-semibold"
        >
          五次大灭绝的损失比较
        </h2>
        <div role="group" aria-label="损失的分类层级" className="flex flex-wrap gap-2">
          {METRICS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === metric}
              className={
                "focus-visible:outline-accent-green min-h-9 border px-3 py-1.5 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 " +
                (id === metric
                  ? "border-accent-green/50 bg-accent-green/10 text-fg-primary"
                  : "border-border-faint text-fg-secondary hover:text-fg-primary")
              }
              onClick={() => setMetric(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="text-fg-secondary mb-4 max-w-2xl text-sm leading-relaxed">
        一个属可以包含多个物种。属的消失发生在它的物种全都消失之后，切换口径可对照同一事件的两类估计。
      </p>
      <ol role="list" className="grid gap-2">
        {events.map((event) => (
          <li key={event.id}>
            <Link
              href={`/life-science/extinctions/${event.id}`}
              className="group border-border-faint bg-bg-near hover:bg-bg-elevated focus-visible:outline-accent-green grid gap-3 border p-4 focus-visible:outline-2 focus-visible:outline-offset-2 sm:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] sm:items-center sm:gap-6 sm:p-5"
            >
              <div>
                <p className="text-fg-muted mb-1 font-mono text-xs tabular-nums">
                  {event.dateDisplay}
                </p>
                <h3 className="font-display text-fg-primary group-hover:text-accent-green text-base font-semibold">
                  {event.name}{" "}
                  <span aria-hidden="true" className="text-fg-muted ml-1">
                    →
                  </span>
                </h3>
                <p className="text-fg-secondary mt-1 text-sm leading-relaxed">
                  {event.description}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="bg-bg-deep h-1.5 flex-1 overflow-hidden rounded-full"
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${event[metric]}%`, backgroundColor: event.accent }}
                  />
                </div>
                <span className="font-display text-fg-primary w-12 text-right text-lg font-semibold tabular-nums">
                  {event[metric]}%
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
      <p className="text-fg-secondary mt-4 max-w-3xl text-xs leading-relaxed">
        该比较采用{" "}
        <a
          href={BIG_FIVE_ESTIMATES.href}
          className="text-accent-green underline underline-offset-4"
        >
          {BIG_FIVE_ESTIMATES.label}
        </a>{" "}
        的同组汇总。不同分析的结果会随化石覆盖和背景损失的处理而变。例如{" "}
        <a
          href={PERMIAN_LOSS_REESTIMATE.href}
          className="text-accent-green underline underline-offset-4"
        >
          {PERMIAN_LOSS_REESTIMATE.label}
        </a>{" "}
        对二叠纪末海洋物种的估计约为 {PERMIAN_LOSS_REESTIMATE.percent}%。
      </p>
    </section>
  );
}
