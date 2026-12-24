import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { ERAS } from "@/subjects/history/lib/eras";
import {
  HISTORY_FIGURE_CATALOG,
  getHistoryFigureSummary,
} from "@/subjects/history/lib/history-catalog";
import { getFigureRouteRecord, type HistoryFigure } from "@/subjects/history/lib/figure-route-data";
import { formatYear, getRegionLabel } from "@/subjects/history/lib/events";
import { figureDomainLabel, formatLifespan } from "@/subjects/history/lib/labels";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { SITE_URL } from "@/lib/constants";
import {
  RecordChronology,
  RecordList,
  RecordParagraphs,
  RecordQuote,
  RecordReferences,
  RecordSection,
} from "../../components/HistoryRecord";
import { HISTORY_ACCENT } from "../../accent";

type Props = { params: Promise<{ slug: string }> };

const figureHref = (name: string) => `/human-history/figures/${encodeURIComponent(name)}`;

// On-demand ISR: prerender nothing at build time. Pages render on first request
// and are cached (dynamicParams defaults to true). This keeps the deployment file
// count low for this high-cardinality route while serving all figures.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const figure = getHistoryFigureSummary(slug);
  if (!figure) notFound();
  const description = figure.desc;
  const siteUrl = SITE_URL;
  const ogImage = `${siteUrl}/api/og?title=${encodeURIComponent(figure.name)}&section=human-history&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/human-history/figures/${slug}`, {
    title: `${figure.name} — 人类历史人物`,
    description,
    openGraph: {
      title: `${figure.name} — 人类历史人物`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

function eraName(era: HistoryFigure["era"]): string {
  return ERAS.find((candidate) => candidate.id === era)?.name ?? era;
}

/** There is no year 0 between 1 BCE and 1 CE. */
function yearsLived({ birth, death }: HistoryFigure): number | null {
  if (birth === null || death === null) return null;
  return death - birth - (birth < 0 && death > 0 ? 1 : 0);
}

function contemporaries(figure: HistoryFigure) {
  return HISTORY_FIGURE_CATALOG.filter(
    (candidate) => candidate.era === figure.era && candidate.name !== figure.name
  ).slice(0, 5);
}

function FigureSidebar({ figure }: { figure: HistoryFigure }) {
  const age = yearsLived(figure);
  return (
    <>
      <TableOfContents accentColor={HISTORY_ACCENT} />
      <SidebarCard title="人物信息">
        <SidebarFacts
          rows={[
            { label: "生卒", value: formatLifespan(figure.birth, figure.death) },
            ...(age === null ? [] : [{ label: "享年", value: `约 ${age} 岁` }]),
            {
              label: "时代",
              value: (
                <Link
                  href={`/human-history/eras/${figure.era}`}
                  className="underline underline-offset-4"
                >
                  {eraName(figure.era)}
                </Link>
              ),
            },
            { label: "地区", value: getRegionLabel(figure.region) },
            { label: "领域", value: figureDomainLabel(figure.domain) },
          ]}
        />
      </SidebarCard>
      <SidebarCard title="同时代人物">
        <SidebarLinks
          links={contemporaries(figure).map(({ name, title }) => ({
            href: figureHref(name),
            title: name,
            note: title,
          }))}
        />
      </SidebarCard>
    </>
  );
}

export default async function FigureDetailPage({ params }: Props) {
  const { slug } = await params;
  const figure = await getFigureRouteRecord(slug);
  if (!figure) notFound();

  return (
    <ArticleLayout
      domain="human-history"
      backHref="/human-history/figures"
      backLabel="← 返回人物"
      url={`/human-history/figures/${slug}`}
      accent={HISTORY_ACCENT}
      eyebrow={figureDomainLabel(figure.domain)}
      eyebrowMeta={[formatLifespan(figure.birth, figure.death), eraName(figure.era)]}
      title={figure.name}
      meta={<p>{figure.title}</p>}
      lede={figure.desc}
      content={[figure.longDesc, ...figure.achievements, ...figure.controversies].join("\n\n")}
      tags={figure.impact}
      sidebar={<FigureSidebar figure={figure} />}
    >
      <div className="md-prose">
        {figure.quote && <RecordQuote text={figure.quote} author={figure.quoteSource} />}
        <RecordSection id="life" title="生平">
          <RecordParagraphs text={figure.longDesc} />
        </RecordSection>
        {figure.keyEvents.length > 0 && (
          <RecordSection id="chronology" title="生平大事年表">
            <RecordChronology
              rows={figure.keyEvents.map((event) => ({
                date: formatYear(event.year),
                content: event.title,
              }))}
            />
          </RecordSection>
        )}
        {figure.achievements.length > 0 && (
          <RecordSection id="achievements" title="主要成就">
            <RecordList items={figure.achievements} />
          </RecordSection>
        )}
        {figure.controversies.length > 0 && (
          <RecordSection id="controversies" title="争议与反思">
            <RecordList items={figure.controversies} />
          </RecordSection>
        )}
        {figure.resolvedReferences.length > 0 && (
          <RecordSection id="references" title="参考文献">
            <RecordReferences references={figure.resolvedReferences} />
          </RecordSection>
        )}
      </div>
    </ArticleLayout>
  );
}
