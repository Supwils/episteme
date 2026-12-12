import Link from "next/link";
import { LESSONS, type LessonCase } from "@/content/human-history/data/lessons.js";
import { LESSON_CONCLUSION } from "@/subjects/history/lib/lesson-conclusion";
import { lessonCaseLinks } from "@/subjects/history/lib/lesson-case-links";
import { HistoryReadingPage } from "../../components/HistoryReadingPage";

export const metadata = { title: "历史启示文字版 — 人类历史" };

function CaseReading({ entry }: { entry: LessonCase }) {
  const links = lessonCaseLinks(entry);
  return (
    <details>
      <summary className="cursor-pointer font-semibold">{entry.title}</summary>
      <div>
        <p>{entry.period}</p>
        <p>{entry.summary}</p>
        {entry.detail.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {links.length > 0 && (
          <ul aria-label="相关人物、事件与讲稿">
            {links.map(({ kind, title, href }) => (
              <li key={href}>
                <a className="underline" href={href}>
                  {kind === "lecture" ? `《${title}》讲稿` : title}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}

export default function LessonsReadingPage() {
  return (
    <HistoryReadingPage title="历史启示文字版" href="/human-history/lessons">
      {LESSONS.map((theme) => (
        <section key={theme.id} id={theme.id}>
          <h2 className="font-display text-xl">{theme.title}</h2>
          <p className="font-semibold">{theme.subtitle}</p>
          <p>{theme.intro}</p>
          {theme.cases.map((entry) => (
            <CaseReading key={entry.title} entry={entry} />
          ))}
          <h3 className="font-semibold">历史规律</h3>
          <p>{theme.lesson}</p>
          <h3 className="font-semibold">当代启示</h3>
          <p>{theme.modernRelevance}</p>
        </section>
      ))}
      <section>
        <h2 className="font-display text-xl">历史给我们的终极启示</h2>
        <p>{LESSON_CONCLUSION.lead}</p>
        {LESSON_CONCLUSION.points.map((point) => (
          <div key={point.title}>
            <h3 className="font-semibold">{point.title}</h3>
            <p>{point.body}</p>
          </div>
        ))}
      </section>
      <Link className="underline" href="/human-history/reading/scholarly">
        按篇阅读全部深度讲稿
      </Link>
    </HistoryReadingPage>
  );
}
