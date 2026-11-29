import Link from "next/link";
import type { OnThisDayEvent } from "../lib/daily-knowledge";
import { dailyLabelFor, dedupeDailyEvents } from "../lib/daily-display";
import { isSafeHref } from "@/lib/urls";

const FALLBACK_URL = "/human-history/timeline";
export function eventHref(event: Pick<OnThisDayEvent, "url">): string {
  const url = event.url?.trim();
  return url && isSafeHref(url) ? url : FALLBACK_URL;
}

export function OnThisDay({ events, date }: { events: OnThisDayEvent[]; date: string }) {
  const [, month, day] = date.split("-").map(Number);
  return (
    <section aria-label="历史上的今天" className="edition-history">
      <div className="edition-section-head">
        <h2>历史上的今天</h2>
        <span>
          {month}月{day}日
        </span>
      </div>
      <ol>
        {dedupeDailyEvents(events)
          .sort((a, b) => a.year - b.year)
          .map((event) => (
            <li key={`${event.year}-${event.title}`}>
              <Link href={eventHref(event)} prefetch={false}>
                <span className="edition-history__year">
                  {event.year < 0 ? `公元前 ${-event.year}` : event.year} 年
                </span>
                <div>
                  <span className="edition-kicker">{dailyLabelFor(event.url, event.domain)}</span>
                  <h3>{event.title}</h3>
                  {event.description && event.description !== event.title && (
                    <p>{event.description}</p>
                  )}
                  {eventHref(event) === FALLBACK_URL && (
                    <span className="edition-text-link">查看历史时间线 →</span>
                  )}
                </div>
              </Link>
            </li>
          ))}
      </ol>
    </section>
  );
}
