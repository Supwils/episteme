import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { ARTICLE_BODY_ROW_CLASS } from "@/components/ArticleLayout";
import { getSpeciesCatalog } from "@/lib/species-catalog";
import { DeepReading } from "@/subjects/life-science/components/DeepReading";
import { treeSelectionHref } from "@/subjects/life-science/lib/phylogeny";
import { getAllDomains, getDomainById } from "@/subjects/life-science/lib/tree-data";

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
  const navigation = [
    { id: "characteristics", label: "核心特征" },
    { id: "key-phyla", label: "代表性类群" },
    ...(representatives.length ? [{ id: "representative-species", label: "相关图鉴记录" }] : []),
    { id: "evolutionary-significance", label: "演化意义" },
    { id: "deep-reading", label: "深度阅读" },
  ];

  return (
    <div className="mx-auto w-full max-w-[90rem] px-5 py-10 sm:px-10 sm:py-16 lg:px-16">
      <div className={ARTICLE_BODY_ROW_CLASS}>
        <article className="max-w-[40rem] min-w-0 flex-1">
          <header className="border-border-faint mb-8 border-b pb-6 sm:mb-10">
            <Link
              href={treeSelectionHref(domain.id)}
              className="text-accent-green focus-visible:outline-accent-green mb-2 inline-flex min-h-11 items-center text-sm underline underline-offset-4 focus-visible:outline-2"
            >
              ← 在生命之树中查看分支
            </Link>
            <h1 className="font-display text-fg-primary text-[2.4rem] leading-tight tracking-tight md:text-[3.2rem]">
              {domain.name}
            </h1>
            <p className="text-fg-muted mt-1 text-sm" lang="en">
              {domain.nameEn}
            </p>
            <p className="text-fg-secondary mt-4 max-w-2xl text-sm leading-relaxed">
              {domain.description}
            </p>
          </header>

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
                <li
                  key={phylum.nameEn}
                  className="border-border-faint bg-bg-near min-w-0 border p-4"
                >
                  <h3 className="font-display text-fg-primary text-base font-semibold">
                    {phylum.name}
                  </h3>
                  <p className="text-fg-muted mt-0.5 text-xs" lang="en">
                    {phylum.nameEn}
                  </p>
                  <p className="text-fg-secondary mt-2 text-sm leading-relaxed">
                    {phylum.description}
                  </p>
                  {phylum.representativeSpeciesIds.length ? (
                    <ul role="list" className="mt-2 flex flex-wrap gap-x-3">
                      {phylum.representativeSpeciesIds.map((id) => {
                        const entry = catalog.get(id);
                        return entry ? (
                          <li key={id}>
                            <Link
                              href={`/life-science/species/${entry.slug}`}
                              className="text-accent-green focus-visible:outline-accent-green inline-flex min-h-9 items-center text-xs underline underline-offset-4 focus-visible:outline-2"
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
                      <p className="text-fg-secondary mt-2 text-sm leading-relaxed">
                        {entry.summary}
                      </p>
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
            <p
              className="text-fg-secondary border-border-faint bg-bg-near border border-l-2 p-4 text-sm leading-relaxed"
              style={{ borderLeftColor: domain.accent }}
            >
              {domain.evolutionarySignificance}
            </p>
          </section>

          <DeepReading {...domain.deepReading} />
        </article>

        <aside className="w-full lg:w-64 lg:shrink-0">
          <div className="space-y-4 lg:sticky lg:top-24">
            <nav aria-label="页面导航" className="border-border-faint bg-bg-near border p-4">
              <ul role="list" className="grid gap-1">
                {navigation.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={"#" + id}
                      className="text-fg-secondary hover:text-accent-green focus-visible:outline-accent-green inline-flex min-h-9 items-center text-sm focus-visible:outline-2"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="其他类群" className="border-border-faint bg-bg-near border p-4">
              <ul role="list" className="grid gap-1">
                {getAllDomains()
                  .filter(({ id }) => id !== domain.id)
                  .map((other) => (
                    <li key={other.id}>
                      <Link
                        href={`/life-science/tree/${other.id}`}
                        className="text-fg-secondary hover:text-accent-green focus-visible:outline-accent-green inline-flex min-h-9 items-center gap-2 text-sm focus-visible:outline-2"
                      >
                        <span
                          aria-hidden="true"
                          className="size-2 rounded-full"
                          style={{ backgroundColor: other.accent }}
                        />
                        {other.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </div>
        </aside>
      </div>
    </div>
  );
}
