import { SCHOLARLY_SUMMARIES } from "@/subjects/history/lib/scholarly-data";
import { scholarlyReadingUrl } from "@/subjects/history/lib/scholarly-reading-url";
import { HistoryReadingPage } from "../../components/HistoryReadingPage";

export const metadata = { title: "深度讲稿目录 — 人类历史" };

export default function ScholarlyReadingIndex() {
  return (
    <HistoryReadingPage title="深度讲稿目录" href="/human-history/scholarly">
      <ul>
        {Object.entries(SCHOLARLY_SUMMARIES).map(([title, summary]) => (
          <li key={title}>
            <a className="underline" href={scholarlyReadingUrl(title)}>
              {title}
            </a>
            {" · "}
            {summary.pageCount} 页
          </li>
        ))}
      </ul>
    </HistoryReadingPage>
  );
}
