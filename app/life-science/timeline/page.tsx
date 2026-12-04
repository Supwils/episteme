import type { Metadata } from "next";
import Link from "next/link";
import { withCanonicalPath } from "@/lib/article-canonical";
import {
  getTimelineChronology,
  getTimelinePreviews,
} from "@/subjects/life-science/lib/timeline-events";
import { EvolutionTimeline } from "@/subjects/life-science/components/visualizations/EvolutionTimeline";
import { TIMELINE_URL } from "@/subjects/life-science/lib/timeline-events/links";

const description = "从地球诞生到早期文明，按年代查阅生命演化记录和化石证据。";

export const metadata: Metadata = withCanonicalPath(TIMELINE_URL, {
  title: "进化时间线 — Episteme · 格致",
  description,
  openGraph: {
    title: "进化时间线 — Episteme · 格致",
    description,
    type: "website",
  },
});

export default function TimelinePage() {
  const events = getTimelineChronology();
  return (
    <div className="mx-auto w-full max-w-[90rem] min-w-0 px-5 py-10 sm:px-10 sm:py-16 lg:px-16">
      <header className="border-border-faint mb-9 border-b pb-8 sm:mb-12">
        <h1 className="font-display text-fg-primary text-[2.4rem] leading-tight tracking-tight md:text-[3.2rem]">
          进化<em className="text-accent-green italic"> 时间线</em>
        </h1>
        <p className="text-fg-secondary mt-3 max-w-xl text-sm leading-relaxed">
          从地球诞生到早期文明，按时间阅读 {events.length} 个生命演化事件。
        </p>
      </header>

      <section className="mb-12" aria-labelledby="timeline-chart">
        <h2 id="timeline-chart" className="text-fg-primary mb-4 scroll-mt-24 text-lg font-semibold">
          交互式演化时间线
        </h2>
        <EvolutionTimeline events={getTimelinePreviews()} />
      </section>

      <section aria-labelledby="timeline-events">
        <h2 id="timeline-events" className="text-fg-primary mb-5 text-lg font-semibold">
          全部事件
        </h2>
        <ol className="border-border-faint ml-1.5 border-l" role="list">
          {events.map(({ event }) => (
            <li key={event.id} className="relative pb-3 pl-5 last:pb-0 sm:pl-8">
              <span
                className="bg-bg-deep absolute top-5 left-0 size-3 -translate-x-1/2 rounded-full border-2"
                style={{ borderColor: event.accent }}
                aria-hidden="true"
              />
              <Link
                href={`/life-science/timeline/${event.id}`}
                className="group border-border-faint bg-bg-near hover:bg-bg-elevated focus-visible:outline-accent-green grid gap-1 border p-4 focus-visible:outline-2 focus-visible:outline-offset-2 sm:grid-cols-[9rem_1fr] sm:gap-4"
              >
                <span className="text-fg-secondary mt-1 font-mono text-xs tabular-nums">
                  {event.era}
                </span>
                <div>
                  <h3 className="font-display text-fg-primary group-hover:text-accent-green mb-1 text-lg leading-snug font-semibold motion-safe:transition-colors">
                    {event.event}
                  </h3>
                  <p className="text-fg-secondary text-sm leading-relaxed">{event.detail}</p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
