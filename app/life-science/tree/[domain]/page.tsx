import { subjectAccent } from "@/lib/design/domain-accent";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { getSpeciesCatalog } from "@/lib/species-catalog";
import { DeepReading } from "@/subjects/life-science/components/DeepReading";
import { treeSelectionHref } from "@/subjects/life-science/lib/phylogeny";
import { getAllDomains, getDomainById } from "@/subjects/life-science/lib/tree-data";

const ACCENT = subjectAccent("life-science");

type Props = { params: Promise<{ domain: string }> };

export function generateStaticParams() {
  return getAllDomains().map(({ id }) => ({ domain: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { domain: domainId } = await params;
  const domain = getDomainById(domainId);
  if (!domain) notFound();
  return withCanonicalPath(`/life-science/tree/${domainId}`, {
    title: `${domain.name}（${domain.nameEn}）— 生命之树`,
    description: domain.description,
  });
}

export default async function DomainDetailPage({ params }: Props) {
  const { domain: domainId } = await params;
  const domain = getDomainById(domainId);
  if (!domain) notFound();

  const catalog = new Map(getSpeciesCatalog().map((entry) => [entry.slug, entry]));
  const representatives = domain.representativeSpeciesIds.flatMap((id) => {
    const entry = catalog.get(id);
    return entry ? [entry] : [];
  });
  const reading = domain.deepReading;
  const text = [
    ...domain.characteristics,
    ...domain.keyPhyla.map(({ description }) => description),
    domain.evolutionarySignificance,
    reading.introduction,
    ...reading.sections.flatMap(({ content }) => content),
  ].join("\n\n");

  return (
    <ArticleLayout
      backHref={treeSelectionHref(domain.id)}
      backLabel="← 在生命之树中查看分支"
      url={`/life-science/tree/${domain.id}`}
      accent={ACCENT}
      eyebrow="三域分类"
      title={domain.name}
      titleEn={domain.nameEn}
      lede={domain.description}
      content={text}
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          <SidebarCard title="另外两个域">
            <SidebarLinks
              links={getAllDomains()
                .filter(({ id }) => id !== domain.id)
                .map((other) => ({
                  href: `/life-science/tree/${other.id}`,
                  title: other.name,
                  note: other.nameEn,
                }))}
            />
          </SidebarCard>
        </>
      }
    >
      <section className="mb-10" aria-labelledby="characteristics">
        <h2
          id="characteristics"
          className="font-display text-fg-primary mb-3 scroll-mt-24 text-xl font-semibold"
        >
          核心特征
        </h2>
        <ul className="text-fg-secondary list-disc space-y-2 pl-5 text-sm leading-relaxed">
          {domain.characteristics.map((trait) => (
            <li key={trait}>{trait}</li>
          ))}
        </ul>
      </section>

      <section className="mb-10" aria-labelledby="key-phyla">
        <h2
          id="key-phyla"
          className="font-display text-fg-primary mb-3 scroll-mt-24 text-xl font-semibold"
        >
          代表性类群
        </h2>
        <ul role="list" className="grid gap-3 sm:grid-cols-2">
          {domain.keyPhyla.map((phylum) => (
            <li key={phylum.nameEn} className="border-border-faint bg-bg-near min-w-0 border p-4">
              <h3 className="font-display text-fg-primary text-base font-semibold">
                {phylum.name}
              </h3>
              <p className="text-fg-muted mt-0.5 text-xs" lang="en">
                {phylum.nameEn}
              </p>
              <p className="text-fg-secondary mt-2 text-sm leading-relaxed">{phylum.description}</p>
              {phylum.representativeSpeciesIds.length ? (
                <ul role="list" className="mt-2 flex flex-wrap gap-x-3">
                  {phylum.representativeSpeciesIds.map((id) => {
                    const entry = catalog.get(id);
                    return entry ? (
                      <li key={id}>
                        <Link
                          href={`/life-science/species/${entry.slug}`}
                          className="text-accent-green focus-visible:outline-accent-green inline-flex min-h-11 items-center text-sm underline underline-offset-4 focus-visible:outline-2"
                        >
                          {entry.title}
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      {representatives.length ? (
        <section className="mb-10" aria-labelledby="representative-species">
          <h2
            id="representative-species"
            className="font-display text-fg-primary mb-3 scroll-mt-24 text-xl font-semibold"
          >
            相关图鉴记录
          </h2>
          <ul role="list" className="grid gap-3 sm:grid-cols-2">
            {representatives.map((entry) => (
              <li key={entry.slug} className="min-w-0">
                <Link
                  href={`/life-science/species/${entry.slug}`}
                  className="group border-border-faint bg-bg-near hover:bg-bg-elevated focus-visible:outline-accent-green block h-full border p-4 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <h3 className="font-display text-fg-primary group-hover:text-accent-green text-base font-semibold">
                    {entry.title}
                  </h3>
                  <p className="text-fg-muted mt-1 text-xs" lang="en">
                    {entry.latinName || entry.titleEn}
                  </p>
                  <p className="text-fg-secondary mt-2 text-sm leading-relaxed">{entry.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mb-10" aria-labelledby="evolutionary-significance">
        <h2
          id="evolutionary-significance"
          className="font-display text-fg-primary mb-3 scroll-mt-24 text-xl font-semibold"
        >
          演化意义
        </h2>
        <p className="text-fg-secondary border-border-faint bg-bg-near border p-4 text-sm leading-relaxed">
          {domain.evolutionarySignificance}
        </p>
      </section>

      <DeepReading {...reading} />
    </ArticleLayout>
  );
}
