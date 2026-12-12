import Link from "next/link";
import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { PhylogeneticTree } from "@/subjects/life-science/components/PhylogeneticTree";
import { treeSelectionHref, type CladeId } from "@/subjects/life-science/lib/phylogeny";
import { getAllDomains } from "@/subjects/life-science/lib/tree-data";

const TREE_PATH = "/life-science/tree";
const description = "沿代表性类群探索生命的亲缘关系，对照三域分类和真核宿主的研究证据。";

export const metadata: Metadata = withCanonicalPath(TREE_PATH, {
  title: "生命之树 — Episteme · 格致",
  description,
  openGraph: { title: "生命之树", description, type: "website" },
});

const STARTS: { id: CladeId; title: string }[] = [
  { id: "cyanobacteria", title: "氧气从哪一类细菌来？" },
  { id: "eukaryota", title: "真核细胞沿哪条支系出现？" },
  { id: "tetrapods", title: "四足动物与哪些鱼有亲缘？" },
  { id: "birds", title: "鸟类在爬行动物中处于哪里？" },
];

export default async function TreePage({
  searchParams,
}: {
  searchParams: Promise<{ model?: string | string[]; node?: string | string[] }>;
}) {
  const { model, node } = await searchParams;
  return (
    <div className="mx-auto w-full max-w-[90rem] min-w-0 px-5 py-10 sm:px-10 sm:py-16 lg:px-16">
      <header className="border-border-faint mb-8 border-b pb-8 sm:mb-12">
        <h1 className="font-display text-fg-primary text-[2.4rem] leading-tight tracking-tight md:text-[3.2rem]">
          生命<em className="text-accent-green italic">之树</em>
        </h1>
        <p className="text-fg-secondary mt-3 max-w-2xl text-sm leading-relaxed">
          沿着共同祖先查看代表性类群。打开一条分支，可以读对应的化石、细胞或分子证据。
        </p>
      </header>

      <nav className="mb-8" aria-label="按问题定位类群">
        <ul role="list" className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {STARTS.map(({ id, title }) => (
            <li key={id}>
              <Link
                href={treeSelectionHref(id)}
                className="border-border-faint bg-bg-near text-fg-primary hover:border-accent-green/50 focus-visible:outline-accent-green flex h-full min-h-11 flex-wrap items-center justify-between gap-x-3 border px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {title}
                <span aria-hidden="true" className="text-accent-green">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="tree-chart" className="mb-12 sm:mb-16">
        <h2
          id="tree-chart"
          className="font-display text-fg-primary mb-3 scroll-mt-24 text-xl font-semibold"
        >
          浏览亲缘关系
        </h2>
        <PhylogeneticTree
          initialModel={Array.isArray(model) ? model[0] : model}
          initialNode={Array.isArray(node) ? node[0] : node}
        />
        <p className="text-fg-muted mt-3 max-w-3xl text-xs leading-relaxed">
          同一分叉下可列出若干代表类群。部分类群的内部顺序尚有争议，图中省略了部分中间分支。
        </p>
      </section>

      <section aria-labelledby="tree-domains" className="border-border-faint border-t pt-8">
        <h2 id="tree-domains" className="font-display text-fg-primary mb-4 text-xl font-semibold">
          细菌、古菌与真核生物
        </h2>
        <ul role="list" className="grid gap-3 sm:grid-cols-3">
          {getAllDomains().map((domain) => (
            <li key={domain.id} className="min-w-0">
              <Link
                href={`/life-science/tree/${domain.id}`}
                className="group border-border-faint bg-bg-near hover:bg-bg-elevated focus-visible:outline-accent-green block h-full border p-5 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <p lang="en" className="text-fg-muted text-xs">
                  {domain.nameEn}
                </p>
                <h3 className="font-display text-fg-primary group-hover:text-accent-green mt-1 text-lg font-semibold">
                  {domain.name}
                </h3>
                <p className="text-fg-secondary mt-2 text-sm leading-relaxed">
                  {domain.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
