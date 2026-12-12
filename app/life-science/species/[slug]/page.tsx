import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { bibliographyToJsonLd } from "@/lib/citations";
import { getAllSpecies, getSpeciesById } from "@/subjects/life-science/lib/species";
import { getDeepReading } from "@/subjects/life-science/lib/deep-reading";
import type { Species } from "@/subjects/life-science/lib/types";
import { DeepReading } from "@/subjects/life-science/components/DeepReading";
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

const ERA_ACCENT: Record<string, string> = {
  太古宙: "#e8a840",
  元古宙: "#c678dd",
  古生代: "#5a9ad8",
  中生代: "#98c379",
  新生代: "#c8a45a",
  第四纪: "#a88adf",
  全新世: "#d19a66",
};

function getAccent(species: Species): string {
  return ERA_ACCENT[species.era] ?? "#4a9e6f";
}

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

  const accent = getAccent(species);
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
      accent={accent}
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
          <TableOfContents accentColor="#4a9e6f" />
          <div className="border-border-faint bg-bg-near border p-5">
            <h3 className="font-display text-fg-primary mb-4 text-sm font-semibold tracking-wide">
              相关物种
            </h3>
            <ul className="space-y-3" role="list">
              {related.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/life-science/species/${r.id}`}
                    className="group flex items-start gap-3 text-sm transition-colors"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: ERA_ACCENT[r.era] ?? "#4a9e6f" }}
                    />
                    <span>
                      <span className="text-fg-secondary group-hover:text-accent-green transition-colors">
                        {r.name}
                      </span>
                      <span className="text-fg-muted ml-1.5 font-mono text-[10px] italic">
                        {r.nameEn}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      }
      sidebarClassName="space-y-6"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        <FactCard label="记录年代" value={era} accent={accent} />
        {period ? <FactCard label="时期" value={period} accent={accent} /> : null}
        <FactCard label="界" value={species.taxonomy.kingdom} accent={accent} />
        {species.taxonomy.phylum && (
          <FactCard label="门" value={species.taxonomy.phylum} accent={accent} />
        )}
        {species.taxonomy.class && (
          <FactCard label="纲" value={species.taxonomy.class} accent={accent} />
        )}
        {species.taxonomy.order && (
          <FactCard label="目" value={species.taxonomy.order} accent={accent} />
        )}
      </div>

      {evidence && (
        <p className="text-fg-muted -mt-8 mb-12 text-sm">
          记录来源 ·{" "}
          <a href={evidence.href} className="text-accent-green underline underline-offset-2">
            {evidence.label}
          </a>
        </p>
      )}

      {prose && (
        <section className="mb-12 scroll-mt-32" id="deep-reading">
          <MarkdownRenderer domain="life-science" content={prose.content} accentColor={accent} />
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
              className="rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-[0.08em]"
              style={{
                borderColor: `${accent}25`,
                color: `color-mix(in oklab, ${accent} 42%, var(--color-fg-primary))`,
                backgroundColor: `${accent}08`,
              }}
            >
              {trait}
            </span>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="mb-12">
        <h2 className="font-display text-fg-primary mb-4 text-xl font-semibold" id="taxonomy">
          分类信息
        </h2>
        <div className="border-border-faint bg-bg-near border p-6">
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TaxonomyEntry label="界" value={species.taxonomy.kingdom} />
            {species.taxonomy.phylum && (
              <TaxonomyEntry label="门" value={species.taxonomy.phylum} />
            )}
            {species.taxonomy.class && <TaxonomyEntry label="纲" value={species.taxonomy.class} />}
            {species.taxonomy.order && <TaxonomyEntry label="目" value={species.taxonomy.order} />}
          </dl>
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

function FactCard({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <dl className="border-border-faint bg-bg-near border p-4">
      <dt className="text-fg-muted mb-1 font-mono text-[9px] tracking-[0.22em] uppercase">
        {label}
      </dt>
      <dd className="font-display text-fg-primary text-sm font-medium" style={{ color: accent }}>
        {value}
      </dd>
    </dl>
  );
}

function TaxonomyEntry({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-fg-muted font-mono text-[9px] tracking-[0.22em] uppercase">{label}</dt>
      <dd className="text-fg-secondary mt-0.5 text-sm">{value}</dd>
    </div>
  );
}

function SpeciesProsePage({ prose, slug }: { prose: SpeciesProse; slug: string }) {
  const accent = "#4a9e6f";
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
      accent={accent}
      eyebrow={prose.category}
      eyebrowMeta={evidenceDate.length ? evidenceDate : undefined}
      title={prose.title}
      titleEn={prose.latinName || prose.titleEn || undefined}
      lede={prose.summary}
      content={prose.content}
      sidebar={
        <>
          <TableOfContents accentColor={accent} />
        </>
      }
      sidebarClassName="space-y-6"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <MarkdownRenderer domain="life-science" content={prose.content} accentColor={accent} />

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
