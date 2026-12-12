import {
  CATEGORY_META,
  ERA_FILTERS,
  FEATURED_EVENTS,
  formatFeaturedYear,
} from "@/subjects/history/lib/featured-timeline";
import { HistoryReadingPage } from "../../components/HistoryReadingPage";

export const metadata = { title: "精选事件时间线文字版 — 人类历史" };

export default function TimelineReadingPage() {
  return (
    <HistoryReadingPage
      title="精选事件时间线文字版"
      href="/human-history"
      backLabel="返回人类历史首页"
    >
      {ERA_FILTERS.map((era) => (
        <section key={era.id}>
          <h2 className="font-display text-xl">{era.label}</h2>
          {FEATURED_EVENTS.filter((event) => event.era === era.id).map((event) => (
            <details key={event.title}>
              <summary className="cursor-pointer font-semibold">
                {formatFeaturedYear(event.year)} · {event.title}
              </summary>
              <div>
                <p>
                  {CATEGORY_META[event.cat]?.label} · {event.desc}
                </p>
                {event.longDesc && <p>{event.longDesc}</p>}
              </div>
            </details>
          ))}
        </section>
      ))}
      <a className="underline" href="/human-history/timeline">
        进入完整时间线
      </a>
    </HistoryReadingPage>
  );
}
