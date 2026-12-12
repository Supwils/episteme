import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { scholarlyReadingUrl } from "@/subjects/history/lib/scholarly-reading-url";
import { decodeSlug } from "@/lib/content-utils";
import { getHistoryEventSummary } from "@/subjects/history/lib/history-catalog";
import { resolveHistoryReferences } from "@/subjects/history/lib/history-references";
import { loadScholarlyDetail, SCHOLARLY_SUMMARIES } from "@/subjects/history/lib/scholarly-data";
import { ArticleLayout } from "@/components/ArticleLayout";
import { TableOfContents } from "@/components/TableOfContents";
import "../../../components/history-reading.css";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [];
}

async function lectureTitle({ params }: Props) {
  const title = decodeSlug((await params).slug);
  if (!Object.hasOwn(SCHOLARLY_SUMMARIES, title)) notFound();
  return title;
}

export async function generateMetadata(props: Props) {
  const title = await lectureTitle(props);
  return withCanonicalPath(scholarlyReadingUrl(title), { title: `${title} — 深度讲稿 — 人类历史` });
}

export default async function ScholarlyReadingPage(props: Props) {
  const title = await lectureTitle(props);
  const lecture = await loadScholarlyDetail(title);
  if (!lecture) notFound();
  const references = resolveHistoryReferences(lecture.references);
  return (
    <ArticleLayout
      title={title}
      backHref="/human-history/reading/scholarly"
      url={scholarlyReadingUrl(title)}
      accent="#c8a951"
      eyebrow="深度讲稿"
      articleClassName="history-reading"
      content={lecture.pages.map((page) => page.body).join("\n\n")}
      sidebar={<TableOfContents />}
      backLabel="返回深度讲稿目录"
    >
      <noscript>
        <nav aria-label="本篇讲稿目录">
          <ol>
            {lecture.pages.map((page, index) => (
              <li key={page.title}>
                <a className="underline" href={`#page-${index + 1}`}>
                  {page.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </noscript>
      {lecture.pages.map((page, index) => (
        <section key={page.title}>
          <h2 id={`page-${index + 1}`} className="font-display scroll-mt-24 text-xl">
            {page.title}
          </h2>
          <MarkdownRenderer domain="human-history" content={page.body} />
        </section>
      ))}
      <section>
        <h2 id="facts" className="font-display text-xl">
          事实卡
        </h2>
        <ul>
          {lecture.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </section>
      {lecture.quote && (
        <blockquote>
          <p>{lecture.quote.text}</p>
          <cite>——{lecture.quote.author}</cite>
        </blockquote>
      )}
      {references.length > 0 && (
        <section>
          <h2 id="references" className="font-display text-xl">
            参考文献
          </h2>
          <ul>
            {references.map((ref) => (
              <li key={ref.title}>
                {ref.author}，{ref.title}
                {ref.titleEn && `（${ref.titleEn}）`}，
                {ref.year < 0 ? `公元前${-ref.year}` : ref.year}年
              </li>
            ))}
          </ul>
        </section>
      )}
      {getHistoryEventSummary(title) && (
        <a className="underline" href={`/human-history/events/${encodeURIComponent(title)}`}>
          阅读“{title}”事件条目
        </a>
      )}
    </ArticleLayout>
  );
}
