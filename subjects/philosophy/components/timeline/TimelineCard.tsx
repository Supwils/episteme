import type { TimelineEvent } from "@/subjects/philosophy/lib/timeline-data";
import { formatYear } from "@/subjects/philosophy/lib/timeline-data";

const SIGNIFICANCE_DOT: Record<TimelineEvent["significance"], string> = {
  1: "bg-brass",
  2: "bg-verdigris",
  3: "bg-fg-disabled",
};

export function TimelineCard({
  event,
  side,
  onFigureClick,
  activeFigure,
}: {
  event: TimelineEvent;
  /** Which side of the centre line the card sits on from md up. */
  side: "left" | "right";
  onFigureClick: (name: string) => void;
  activeFigure: string | null;
}) {
  return (
    <li className="relative mb-6 pl-10 md:mb-8 md:pl-0">
      <span
        aria-hidden="true"
        className={`border-bg-deep absolute top-6 left-4 h-3 w-3 -translate-x-1/2 rounded-full border-2 md:left-1/2 ${SIGNIFICANCE_DOT[event.significance]}`}
      />
      <article
        className={`border-border-faint bg-bg-panel border p-5 md:w-[calc(50%-2rem)] ${
          side === "right" ? "md:ml-auto" : ""
        }`}
      >
        <p className="text-fg-secondary flex flex-wrap items-baseline gap-x-3 text-sm">
          <span className="text-brass-ink font-semibold tabular-nums">
            {formatYear(event.year)}
          </span>
          <span>{event.category}</span>
          {event.significance === 1 && <span>里程碑</span>}
          {event.significance === 3 && <span>相关背景</span>}
        </p>
        <h3 className="font-display text-fg-primary mt-2 text-lg leading-snug font-semibold">
          {event.title}
        </h3>
        <p className="text-fg-secondary mt-2 text-sm leading-relaxed">{event.description}</p>
        {event.figures.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            <noscript>{event.figures.join("、")}</noscript>
            {event.figures.map((name) => (
              <button
                key={name}
                data-script-only
                type="button"
                aria-pressed={activeFigure === name}
                onClick={() => onFigureClick(name)}
                className="border-border-subtle text-fg-secondary hover:border-brass aria-pressed:border-brass aria-pressed:text-fg-primary min-h-11 border px-3 transition-colors"
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </article>
    </li>
  );
}
