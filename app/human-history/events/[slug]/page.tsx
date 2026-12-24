import { notFound } from "next/navigation";
import Link from "next/link";
import { withCanonicalPath } from "@/lib/article-canonical";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import {
  formatYear,
  getAllEvents,
  getCatLabel,
  getEventBySlug,
  getRegionLabel,
} from "@/subjects/history/lib/events";
import { getEventRouteRecord, type EnrichedEvent } from "@/subjects/history/lib/event-route-data";
import { EventRecord } from "../../components/EventRecord";
import { HISTORY_ACCENT } from "../../accent";
import { SITE_URL } from "@/lib/constants";

interface Props {
  params: Promise<{ slug: string }>;
}

const ROLE_LABELS: Record<string, string> = {
  initiated: "发起",
  participated: "参与",
  influenced: "影响",
  opposed: "反对",
};

const RELATION_LABELS: Record<string, string> = {
  caused: "因果",
  influenced: "影响",
  contemporary: "同时代",
  "reacted-to": "回应",
};

const eventHref = (title: string) => `/human-history/events/${encodeURIComponent(title)}`;

export async function generateStaticParams() {
  return []; // On-demand SSG: build on first request, then cache until the next deployment
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();
  const description = event.desc;
  const siteUrl = SITE_URL;
  const ogImage = `${siteUrl}/api/og?title=${encodeURIComponent(event.title)}&section=human-history&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/human-history/events/${slug}`, {
    title: `${event.title} — 人类历史事件`,
    description,
    openGraph: {
      title: `${event.title} — 人类历史事件`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

/** The data can relate two events in two ways; each event is listed once with every reason. */
function relatedEventLinks(event: EnrichedEvent) {
  const reasons = new Map<string, string[]>();
  for (const relation of event.relatedEvents) {
    const title = relation.source === event.title ? relation.target : relation.source;
    const reason = `${RELATION_LABELS[relation.type] ?? relation.type}：${relation.description}`;
    reasons.set(title, [...(reasons.get(title) ?? []), reason]);
  }
  return Array.from(reasons, ([title, notes]) => ({
    href: eventHref(title),
    title,
    note: notes.join("；"),
  }));
}

function neighbours(event: EnrichedEvent) {
  const sameEra = getAllEvents()
    .filter((candidate) => candidate.era === event.era)
    .sort((a, b) => a.year - b.year);
  const index = sameEra.findIndex((candidate) => candidate.title === event.title);
  const link = (position: number) => {
    const neighbour = sameEra[position];
    return neighbour ? { href: eventHref(neighbour.title), title: neighbour.title } : null;
  };
  return { prev: link(index - 1), next: link(index + 1) };
}

function EventSidebar({ event }: { event: EnrichedEvent }) {
  const related = relatedEventLinks(event);
  return (
    <>
      <TableOfContents accentColor={HISTORY_ACCENT} />
      <SidebarCard title="事件信息">
        <SidebarFacts
          rows={[
            { label: "时间", value: formatYear(event.year) },
            {
              label: "时代",
              value: (
                <Link
                  href={`/human-history/eras/${event.era}`}
                  className="underline underline-offset-4"
                >
                  {event.eraName}
                </Link>
              ),
            },
            { label: "地区", value: getRegionLabel(event.region) },
            { label: "类别", value: getCatLabel(event.cat) },
          ]}
        />
      </SidebarCard>
      {event.figureLinks.length > 0 && (
        <SidebarCard title="关键人物">
          <SidebarLinks
            links={event.figureLinks.map((link) => ({
              href: `/human-history/figures/${encodeURIComponent(link.figureId)}`,
              title: link.figureId,
              note: ROLE_LABELS[link.role] ?? link.role,
            }))}
          />
        </SidebarCard>
      )}
      {related.length > 0 && (
        <SidebarCard title="相关事件">
          <SidebarLinks links={related} />
        </SidebarCard>
      )}
    </>
  );
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEventRouteRecord(slug);
  if (!event) notFound();

  const pages = event.detail?.pages ?? [];
  const facts = event.detail?.facts ?? [];
  // longDesc is the overview the timeline shows; it stands in only where no pages exist.
  const text = pages.length > 0 ? pages.map((page) => page.body).join("\n\n") : event.longDesc;
  const { prev, next } = neighbours(event);

  return (
    <ArticleLayout
      domain="human-history"
      backHref="/human-history/timeline"
      backLabel="← 返回时间线"
      url={`/human-history/events/${slug}`}
      accent={HISTORY_ACCENT}
      eyebrow={getCatLabel(event.cat)}
      eyebrowMeta={[formatYear(event.year), event.eraName, getRegionLabel(event.region)]}
      title={event.title}
      lede={event.desc}
      content={[text, ...facts].join("\n\n")}
      sidebar={<EventSidebar event={event} />}
      prev={prev}
      next={next}
      prevLabel="上一事件"
      nextLabel="下一事件"
    >
      <EventRecord event={event} />
    </ArticleLayout>
  );
}
