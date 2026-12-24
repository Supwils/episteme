import type { Metadata } from "next";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import { getAllMathEras } from "@/subjects/mathematics/lib/eras";

export const metadata: Metadata = {
  title: "数学时间线 — Episteme · 格致",
  description: "从古代计数到当代范畴论，浏览数学发展的完整时间线",
  openGraph: {
    title: "数学时间线 — Episteme · 格致",
    description: "从古代计数到当代范畴论，浏览数学发展的完整时间线",
    type: "website",
  },
};

export default function MathTimelinePage() {
  const eras = getAllMathEras();

  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="mathematics"
        title="时间线"
        description={`从古代计数到当代范畴论，数学史在这里分成 ${eras.length} 个时代，每个时代列出起止年份和最重要的进展。`}
        actions={<CatalogAction href="/mathematics/mathematicians">按人物阅读数学史</CatalogAction>}
      />
      <ol className="border-border-strong max-w-3xl space-y-10 border-l pl-6 sm:pl-8">
        {eras.map((era) => (
          <li key={era.id} className="relative">
            <span
              aria-hidden="true"
              className="border-brass bg-bg-deep absolute top-1.5 -left-6 h-3 w-3 -translate-x-1/2 rounded-full border-2 sm:-left-8"
            />
            <p className="text-fg-secondary text-sm tabular-nums">{era.period}</p>
            <h2 className="font-display text-fg-primary mt-1 text-xl font-semibold">{era.name}</h2>
            <p lang="en" className="text-fg-muted font-display text-sm italic">
              {era.nameEn}
            </p>
            <p className="text-fg-secondary mt-2 text-base leading-relaxed">{era.keyFact}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
