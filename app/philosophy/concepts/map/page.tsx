import Link from "next/link";
import type { Metadata } from "next";
import { ConceptMap } from "@/subjects/philosophy/components/visualizations/ConceptMap";

import { getAllConcepts } from "@/lib/concepts";
import { CONCEPT_NODES, CONCEPT_RELATIONS } from "@/subjects/philosophy/lib/concept-relationships";

export const metadata: Metadata = {
  title: "哲学概念图谱 — Episteme · 格致",
  description: "交互式哲学概念关系图谱，可视化展示概念之间的对立、依赖与关联",
};

export default function ConceptMapPage() {
  const articles = getAllConcepts();
  const links: Record<string, string> = {};
  const labels = new Map(CONCEPT_NODES.map((node) => [node.id, node.label]));
  for (const node of CONCEPT_NODES) {
    const article =
      articles.find((a) => a.title === node.label) ?? articles.find((a) => a.slug === node.id);
    if (article) links[node.id] = `/philosophy/concepts/${article.slug}`;
  }
  function concept(id: string) {
    return links[id] ? (
      <a className="underline" href={links[id]}>
        {labels.get(id)}
      </a>
    ) : (
      labels.get(id)
    );
  }
  return (
    <div className="bg-bg-deep text-fg-primary flex h-screen flex-col">
      <header className="shrink-0 px-6 py-4 sm:px-10">
        <p className="text-fg-muted mb-1 font-mono text-[10px] tracking-[0.42em] uppercase">
          philosophy / concepts / map
        </p>
        <h1 className="font-display text-fg-primary text-xl tracking-tight sm:text-2xl">
          概念<em className="text-accent-gold italic"> 图谱</em>
        </h1>
      </header>
      <noscript>
        <section className="mx-auto w-full max-w-3xl overflow-y-auto px-6 pb-8">
          <h2 className="mb-3 text-lg">概念之间的关系</h2>
          <ul className="space-y-2">
            {CONCEPT_RELATIONS.map((edge) => (
              <li key={edge.source + "/" + edge.target}>
                {concept(edge.source)} · {concept(edge.target)} — {edge.description}
              </li>
            ))}
          </ul>
          <Link className="mt-5 inline-block underline" href="/philosophy/concepts">
            浏览全部概念
          </Link>
        </section>
      </noscript>
      <ConceptMap articleLinks={links} className="flex min-h-0 flex-1 flex-col" />
    </div>
  );
}
