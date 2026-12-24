import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import Link from "next/link";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { ERAS, getAdjacentEras, getEraBySlug, type EraDetail } from "@/subjects/history/lib/eras";
import { formatYear, getCatLabel, getRegionLabel } from "@/subjects/history/lib/events";
import {
  HISTORY_EVENT_CATALOG,
  HISTORY_FIGURE_CATALOG,
  type HistoryEventSummary,
  type HistoryFigureSummary,
} from "@/subjects/history/lib/history-catalog";
import { formatLifespan } from "@/subjects/history/lib/labels";
import {
  RecordChronology,
  RecordList,
  RecordParagraphs,
  RecordQuote,
  RecordReferences,
  RecordSection,
} from "../../components/HistoryRecord";
import { HISTORY_ACCENT } from "../../accent";
import { SITE_URL } from "@/lib/constants";

interface Props {
  params: Promise<{ slug: string }>;
}

const RECORD_LINK = "hover:text-fg-primary underline-offset-4 hover:underline";

const eraRange = (era: EraDetail) => `${formatYear(era.startYear)} — ${formatYear(era.endYear)}`;
const eraLink = (era: EraDetail | null) =>
  era && { href: `/human-history/eras/${era.id}`, title: era.name };

export async function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const era = getEraBySlug(slug);
  if (!era) notFound();
  const description = era.desc;
  const siteUrl = SITE_URL;
  const ogImage = `${siteUrl}/api/og?title=${encodeURIComponent(era.name)}&section=human-history&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/human-history/eras/${slug}`, {
    title: `${era.name} — 人类历史`,
    description,
    openGraph: {
      title: `${era.name} — 人类历史`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

function getEraEvents(eraId: string): HistoryEventSummary[] {
  return HISTORY_EVENT_CATALOG.filter((event) => event.era === eraId).sort(
    (left, right) => left.year - right.year
  );
}

function getEraFigures(eraId: string): HistoryFigureSummary[] {
  return HISTORY_FIGURE_CATALOG.filter((figure) => figure.era === eraId).sort(
    (left, right) => (left.birth ?? 0) - (right.birth ?? 0)
  );
}

function EraEvents({ events }: { events: HistoryEventSummary[] }) {
  return (
    <RecordChronology
      rows={events.map((event) => ({
        date: formatYear(event.year),
        content: (
          <>
            <h3 className="font-display m-0 text-base leading-7 font-semibold">
              <Link
                href={`/human-history/events/${encodeURIComponent(event.title)}`}
                prefetch={false}
                className={RECORD_LINK}
              >
                {event.title}
              </Link>
            </h3>
            <p className="text-fg-secondary m-0 text-[0.9375rem]">{event.desc}</p>
            <p className="text-fg-muted m-0 text-sm">
              {getCatLabel(event.cat)} · {getRegionLabel(event.region)}
            </p>
          </>
        ),
      }))}
    />
  );
}

function EraFigures({ figures }: { figures: HistoryFigureSummary[] }) {
  return (
    <ul role="list" className="border-border-faint m-0 mt-4 list-none border-t p-0">
      {figures.map((figure) => (
        <li key={figure.name} className="border-border-faint border-b py-4 leading-7">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h3 className="font-display text-fg-primary m-0 text-base font-semibold">
              <Link
                href={`/human-history/figures/${encodeURIComponent(figure.name)}`}
                prefetch={false}
                className={RECORD_LINK}
              >
                {figure.name}
              </Link>
            </h3>
            <span className="text-fg-muted text-sm">
              {figure.title} · {formatLifespan(figure.birth, figure.death)}
            </span>
          </div>
          <p className="text-fg-secondary m-0 text-[0.9375rem]">{figure.desc}</p>
          {figure.quote && <p className="text-fg-muted m-0 mt-1 text-sm">“{figure.quote}”</p>}
        </li>
      ))}
    </ul>
  );
}

function EraSidebar({ era }: { era: EraDetail }) {
  return (
    <>
      <TableOfContents accentColor={HISTORY_ACCENT} />
      <SidebarCard title="时代信息">
        <SidebarFacts rows={[{ label: "起止", value: eraRange(era) }]} />
      </SidebarCard>
      <SidebarCard title="其他时代">
        <SidebarLinks
          links={ERAS.filter(({ id }) => id !== era.id).map((other) => ({
            href: `/human-history/eras/${other.id}`,
            title: other.name,
            note: eraRange(other),
          }))}
        />
      </SidebarCard>
    </>
  );
}

export default async function EraDetailPage({ params }: Props) {
  const { slug } = await params;
  const era = getEraBySlug(slug);
  if (!era) notFound();

  const events = getEraEvents(slug);
  const figures = getEraFigures(slug);
  const { prev, next } = getAdjacentEras(slug);

  return (
    <ArticleLayout
      domain="human-history"
      backHref="/human-history/timeline"
      backLabel="← 返回时间线"
      url={`/human-history/eras/${slug}`}
      accent={HISTORY_ACCENT}
      eyebrow="时代"
      eyebrowMeta={[eraRange(era)]}
      title={era.name}
      lede={era.desc}
      content={[era.longDesc, ...events.map((event) => event.desc), era.legacy].join("\n\n")}
      tags={era.highlights}
      sidebar={<EraSidebar era={era} />}
      prev={eraLink(prev)}
      next={eraLink(next)}
      prevLabel="上一个时代"
      nextLabel="下一个时代"
    >
      <div className="md-prose">
        <RecordQuote text={era.quote.text} author={era.quote.author} />
        <RecordParagraphs text={era.longDesc} />
        {events.length > 0 && (
          <RecordSection id="events" title="重大事件年表">
            <EraEvents events={events} />
          </RecordSection>
        )}
        {figures.length > 0 && (
          <RecordSection id="figures" title="关键人物">
            <EraFigures figures={figures} />
          </RecordSection>
        )}
        <RecordSection id="achievements" title="文明成就">
          <RecordList items={era.achievements} />
        </RecordSection>
        <RecordSection id="legacy" title="历史遗产">
          <RecordParagraphs text={era.legacy} />
        </RecordSection>
        <RecordSection id="further-reading" title="延伸阅读">
          <RecordReferences references={era.deepReading} />
        </RecordSection>
      </div>
    </ArticleLayout>
  );
}
