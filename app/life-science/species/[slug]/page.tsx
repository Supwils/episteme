import { subjectAccent } from "@/lib/design/domain-accent";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { bibliographyToJsonLd } from "@/lib/citations";
import { getAllSpecies, getSpeciesById } from "@/subjects/life-science/lib/species";
import { getDeepReading } from "@/subjects/life-science/lib/deep-reading";
import type { Species } from "@/subjects/life-science/lib/types";
import { DeepReading } from "@/subjects/life-science/components/DeepReading";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { FadeInSection } from "@/components/FadeInSection";
import { SITE_URL } from "@/lib/constants";
import { serializeJsonLd, createArticleJsonLd } from "@/lib/jsonld";
import SafeRender from "@/components/SafeRender";
import RelatedContent from "@/components/RelatedContent";
import { CellExplorer } from "@/subjects/life-science/components/visualizations/CellExplorer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ArticleLayoutWithPlate } from "@/components/article-visuals/ArticleLayoutWithPlate";
import { featuredSpeciesDate, getSpeciesProse, type SpeciesProse } from "@/lib/species-prose";
import { LifeScienceContextLinks } from "@/subjects/life-science/components/LifeScienceContextLinks";
import { getTimelineContextForSpecies } from "@/subjects/life-science/lib/reading-context";
import { redirectIfMerged } from "@/lib/merged-articles";

type Props = { params: Promise<{ slug: string }> };

const ACCENT = subjectAccent("life-science");

function speciesDescription(species: Species, prose: SpeciesProse | null) {
  const { era, period } = featuredSpeciesDate(species, prose);
  return (
    prose?.summary ??
    (species.evidence && species.story) ??
    `${[era, period].filter(Boolean).join(" ")}。${species.keyTraits.join("、")}`
  );
}

export function generateStaticParams() {
  return []; // On-demand SSG: build on first request, then cache until the next deployment
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  redirectIfMerged("/life-science/species", slug);
  const species = getSpeciesById(slug);
  const prose = getSpeciesProse(slug);
  if (!species && !prose) notFound();
  const name = species ? species.name : prose!.title;
  const nameEn = prose?.latinName || species?.nameEn || prose?.titleEn;
  const title = nameEn ? `${name}（${nameEn}）` : name;
  const description = species
    ? speciesDescription(species, prose)
    : (prose!.summary ?? `${prose!.category}。${prose!.tags.join("、")}`);
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(name)}&section=life-science&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/life-science/species/${slug}`, {
    title: `${title} — 生命科学`,
    description,
    openGraph: {
      title: `${title} — 生命科学`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

export default async function SpeciesDetailPage({ params }: Props) {
  const { slug } = await params;
  redirectIfMerged("/life-science/species", slug);
  const species = getSpeciesById(slug);
  const prose = getSpeciesProse(slug);
  if (!species && !prose) notFound();

  // Essay-only species (curated prose, no structured record yet) get a prose page.
  if (!species) return <SpeciesProsePage prose={prose!} slug={slug} />;

  const { era, period } = featuredSpeciesDate(species, prose);
  const scholarlyName = prose?.latinName || species.nameEn;
  const allSpecies = getAllSpecies();
  const related = allSpecies
    .filter(
      (s) =>
        s.id !== species.id &&
        (s.era === species.era || s.taxonomy.phylum === species.taxonomy.phylum)
    )
    .slice(0, 6);
  const deepReading = prose ? undefined : getDeepReading(slug);
  const evidence = prose ? undefined : species.evidence;
  const citationLinks = deepReading?.citations.flatMap(({ doi }) =>
    doi ? [`https://doi.org/${doi}`] : []
  );

  const { kingdom, phylum, class: taxonClass, order } = species.taxonomy;
  const facts = [
    { label: "记录年代", value: era },
    { label: "时期", value: period },
    { label: "界", value: kingdom },
    { label: "门", value: phylum },
    { label: "纲", value: taxonClass },
    { label: "目", value: order },
  ].filter((row) => row.value);

  const jsonLd = createArticleJsonLd({
    title: `${species.name}（${scholarlyName}）`,
    description: speciesDescription(species, prose),
    url: `${SITE_URL}/life-science/species/${slug}`,
    dateModified: prose?.updated,
    citations: prose
      ? bibliographyToJsonLd(prose.content)
      : [...new Set([...(evidence ? [evidence.href] : []), ...(citationLinks ?? [])])],
    keywords: [species.name, scholarlyName, era, period ?? "", ...species.keyTraits].filter(
      Boolean
    ),
  });

  return (
    <ArticleLayoutWithPlate
      backHref="/life-science/species"
      url={`/life-science/species/${slug}`}
      backLabel="← 返回物种图鉴"
      accent={ACCENT}
      eyebrow={era}
      eyebrowMeta={[
        species.taxonomy.phylum ?? species.taxonomy.kingdom,
        species.extinct ? "已灭绝" : "现存",
      ]}
      title={species.name}
      titleEn={scholarlyName}
      lede={prose?.summary ?? (evidence && species.story)}
      content={prose?.content ?? ""}
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          <SidebarCard title="物种档案">
            <SidebarFacts rows={facts} />
          </SidebarCard>
          {related.length > 0 && (
            <SidebarCard title="相关物种">
              <SidebarLinks
                links={related.map((other) => ({
                  href: `/life-science/species/${other.id}`,
                  title: other.name,
                  note: other.nameEn,
                }))}
              />
            </SidebarCard>
          )}
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {evidence && (
        <p className="text-fg-muted mb-12 text-sm">
          记录来源 ·{" "}
          <a href={evidence.href} className="text-accent-green underline underline-offset-2">
            {evidence.label}
          </a>
        </p>
      )}

      {prose && (
        <section className="mb-12 scroll-mt-32" id="deep-reading">
          <MarkdownRenderer domain="life-science" content={prose.content} accentColor={ACCENT} />
        </section>
      )}

      {deepReading && (
        <div className="mb-12">
          <DeepReading {...deepReading} />
        </div>
      )}

      <FadeInSection className="mb-12">
        <h2 className="font-display text-fg-primary mb-4 text-xl font-semibold" id="key-traits">
          关键特征
        </h2>
        <div className="flex flex-wrap gap-2">
          {species.keyTraits.map((trait) => (
            <span
              key={trait}
              className="border-border-subtle text-fg-secondary border px-3 py-1.5 text-sm"
            >
              {trait}
            </span>
          ))}
        </div>
      </FadeInSection>

      {["动物界", "植物界", "真菌界"].includes(species.taxonomy.kingdom) && (
        <section className="mb-12" aria-labelledby="cell-structure">
          <h2
            className="font-display text-fg-primary mb-4 scroll-mt-28 text-xl font-semibold"
            id="cell-structure"
          >
            细胞结构示意
          </h2>
          <div className="border-border-faint bg-bg-near border p-6">
            <CellExplorer
              initialType={species.taxonomy.kingdom === "植物界" ? "plant" : "animal"}
            />
          </div>
        </section>
      )}

      <LifeScienceContextLinks
        id="species-timeline-context"
        title="进化时间线"
        links={getTimelineContextForSpecies(slug)}
      />

      <SafeRender>
        <RelatedContent slug={slug} domain="life-science" entityId={slug} />
      </SafeRender>
    </ArticleLayoutWithPlate>
  );
}

function SpeciesProsePage({ prose, slug }: { prose: SpeciesProse; slug: string }) {
  const evidenceDate = [prose.era, prose.period].filter((part): part is string => Boolean(part));
  const jsonLd = createArticleJsonLd({
    title: prose.titleEn ? `${prose.title}（${prose.titleEn}）` : prose.title,
    description: prose.summary ?? `${prose.category}。${prose.tags.join("、")}`,
    url: `${SITE_URL}/life-science/species/${slug}`,
    dateModified: prose.updated,
    citations: bibliographyToJsonLd(prose.content),
    keywords: [prose.title, prose.titleEn, prose.latinName, prose.category, ...prose.tags].filter(
      (k): k is string => Boolean(k)
    ),
  });
  return (
    <ArticleLayoutWithPlate
      backHref="/life-science/species"
      url={`/life-science/species/${slug}`}
      backLabel="← 返回物种图鉴"
      accent={ACCENT}
      eyebrow={prose.category}
      eyebrowMeta={evidenceDate.length ? evidenceDate : undefined}
      title={prose.title}
      titleEn={prose.latinName || prose.titleEn || undefined}
      lede={prose.summary}
      content={prose.content}
      sidebar={<TableOfContents accentColor={ACCENT} />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <MarkdownRenderer domain="life-science" content={prose.content} accentColor={ACCENT} />

      <LifeScienceContextLinks
        id="species-timeline-context"
        title="进化时间线"
        links={getTimelineContextForSpecies(slug)}
      />

      <SafeRender>
        <RelatedContent slug={slug} domain="life-science" entityId={slug} />
      </SafeRender>
    </ArticleLayoutWithPlate>
  );
}
