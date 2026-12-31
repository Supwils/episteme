import type { TimelineEvent } from "@/subjects/philosophy/lib/timeline-data";
import { formatYear } from "@/subjects/philosophy/lib/timeline-data";

/** One dated row: year, then title and description, then the people in it. */
export function TimelineCard({
  event,
  onFigureClick,
  activeFigure,
}: {
  event: TimelineEvent;
  onFigureClick: (name: string) => void;
  activeFigure: string | null;
}) {
  return (
    <li className="border-border-faint grid gap-x-8 gap-y-1 border-b py-4 lg:grid-cols-[9rem_minmax(0,1fr)_minmax(0,18rem)]">
      <p className="text-fg-muted flex items-baseline gap-3 text-sm lg:block">
        <span className="text-brass-ink font-semibold tabular-nums lg:block">
          {formatYear(event.year)}
        </span>
        <span>
          {event.category}
          {event.significance === 1 && " · 里程碑"}
          {event.significance === 3 && " · 相关背景"}
        </span>
      </p>
      <div>
        <h3 className="font-display text-fg-primary text-lg leading-snug font-semibold">
          {event.title}
        </h3>
        <p className="text-fg-secondary mt-1 max-w-[62ch] text-sm leading-relaxed">
          {event.description}
        </p>
      </div>
      {event.figures.length > 0 && (
        <div className="flex flex-wrap content-start gap-x-4 text-sm lg:-mt-2.5">
          <noscript>{event.figures.join("、")}</noscript>
          {event.figures.map((name) => (
            <button
              key={name}
              data-script-only
              type="button"
              aria-pressed={activeFigure === name}
              onClick={() => onFigureClick(name)}
              className="text-fg-secondary hover:text-fg-primary aria-pressed:text-brass-ink decoration-border-strong min-h-11 text-left underline underline-offset-4 transition-colors"
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </li>
  );
}
