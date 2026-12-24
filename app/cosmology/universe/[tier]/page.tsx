import { subjectAccent } from "@/lib/design/domain-accent";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { withCanonicalPath } from "@/lib/article-canonical";
import {
  hasTierContent,
  getTierContent,
  tierFromSlug,
  COSMOLOGY_TIER_ORDER,
  COSMOLOGY_TIER_ROUTES,
  COSMOLOGY_TIERS,
  type CosmologyTierId,
} from "@/subjects/cosmology/lib/tiers";

const ACCENT = subjectAccent("cosmology");
const SOURCE_KINDS = { paper: "论文", agency: "机构", encyclopedia: "百科" } as const;
const HEADING_CLASS = "font-display text-fg-primary mb-4 scroll-mt-24 text-xl font-semibold";

function tierLink(id: CosmologyTierId) {
  return {
    href: `/cosmology/universe/${COSMOLOGY_TIER_ROUTES[id]}`,
    title: COSMOLOGY_TIERS[id].shortLabel,
  };
}

export function generateStaticParams() {
  return COSMOLOGY_TIER_ORDER.map((tierId) => ({ tier: COSMOLOGY_TIER_ROUTES[tierId] }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tier: string }>;
}): Promise<Metadata> {
  const slug = (await params).tier;
  const tierId = tierFromSlug(slug);
  if (!tierId || !hasTierContent(tierId)) return {};
  const name = COSMOLOGY_TIERS[tierId].shortLabel;
  const level = COSMOLOGY_TIER_ORDER.indexOf(tierId) + 1;
  return withCanonicalPath(`/cosmology/universe/${slug}`, {
    title: `${name} — 宇宙尺度 — 宇宙学 — Episteme · 格致`,
    description: `从可观测宇宙缩放到地球的第 ${level} 级尺度：${name}。`,
  });
}

export default async function CosmologyTierPage({ params }: { params: Promise<{ tier: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.tier;
  const tierId = tierFromSlug(slug);

  if (!tierId || !hasTierContent(tierId)) notFound();

  const content = getTierContent(tierId);
  const tierIndex = COSMOLOGY_TIER_ORDER.indexOf(tierId);
  const prevTier = tierIndex > 0 ? COSMOLOGY_TIER_ORDER[tierIndex - 1] : null;
  const nextTier =
    tierIndex < COSMOLOGY_TIER_ORDER.length - 1 ? COSMOLOGY_TIER_ORDER[tierIndex + 1] : null;

  return (
    <ArticleLayout
      // The section's own index redirects to the first scale, so go back to the list.
      backHref="/cosmology#landing-cosmology-tiers"
      backLabel="← 返回宇宙尺度层级"
      url={`/cosmology/universe/${slug}`}
      domain="cosmology"
      accent={ACCENT}
      eyebrow={`第 ${tierIndex + 1} 级尺度`}
      title={content.name.primary}
      titleEn={content.name.latin}
      lede={content.tagline}
      meta={content.whisper ? <p className="text-sm">{content.whisper}</p> : undefined}
      content={content.narrative.flatMap(({ body }) => body).join("\n\n")}
      prev={prevTier && tierLink(prevTier)}
      next={nextTier && tierLink(nextTier)}
      prevLabel="更大的尺度"
      nextLabel="更小的尺度"
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          <SidebarCard title="其他尺度">
            <SidebarLinks
              links={COSMOLOGY_TIER_ORDER.filter((id) => id !== tierId).map((id) => ({
                ...tierLink(id),
                note: COSMOLOGY_TIERS[id].label,
              }))}
            />
          </SidebarCard>
        </>
      }
    >
      {/* Same scale exists as an interactive 3D scene in universe-physics. */}
      <Link
        href={`/universe-physics/universe/${slug}`}
        className="border-border-strong hover:border-brass mb-10 flex min-h-11 items-center justify-between gap-4 border px-5 py-4 transition-colors"
      >
        <span>
          <span className="text-fg-primary block font-semibold">在 3D 中漫游这一尺度</span>
          <span className="text-fg-secondary block text-sm">
            物理学「宇宙地图」里的同一层，可以拖动和缩放
          </span>
        </span>
        <span aria-hidden="true" className="text-fg-secondary shrink-0">
          →
        </span>
      </Link>

      {content.dataCards.length > 0 && (
        <section className="mb-12">
          <h2 id="tier-data" className={HEADING_CLASS}>
            数据
          </h2>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {content.dataCards.map((card, i) => (
              <div
                key={i}
                className="border-border-faint bg-bg-near min-w-0 border p-4 [overflow-wrap:anywhere]"
              >
                <dt className="text-fg-muted mb-1 text-xs">
                  {card.label}
                  {card.latinLabel && <span className="ml-1">({card.latinLabel})</span>}
                </dt>
                <dd className="text-fg-primary text-lg font-semibold">{card.value}</dd>
                {card.hint && <dd className="text-fg-muted mt-1 text-xs">{card.hint}</dd>}
              </div>
            ))}
          </dl>
        </section>
      )}

      {content.narrative.map((section, i) => (
        <section key={section.heading} className="mb-10">
          <h2 id={`tier-section-${i + 1}`} className={HEADING_CLASS}>
            {section.heading}
          </h2>
          <div className="space-y-4">
            {section.body.map((paragraph, j) => (
              <p key={j} className="text-fg-secondary text-[1.0625rem] leading-[1.85]">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ))}

      {content.sources.length > 0 && (
        <section className="mb-12">
          <h2 id="tier-sources" className={HEADING_CLASS}>
            参考来源
          </h2>
          <ul className="list-none space-y-2 p-0">
            {content.sources.map((source, i) => (
              <li key={i} className="flex items-baseline gap-3">
                <span className="text-fg-muted shrink-0 text-xs">{SOURCE_KINDS[source.kind]}</span>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-cool min-w-0 text-sm [overflow-wrap:anywhere] underline underline-offset-4"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </ArticleLayout>
  );
}
