import type { Metadata } from "next";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import { COSMOLOGY_ERAS } from "@/subjects/cosmology/lib/eras";
import { CosmicTimeline } from "@/subjects/cosmology/components/visualizations/CosmicTimeline";

export const metadata: Metadata = {
  title: "宇宙时间线 — 宇宙学 — Episteme · 格致",
  description: "从大爆炸到今天，138 亿年宇宙演化史的时间线",
  openGraph: {
    title: "宇宙时间线 — 宇宙学",
    description: "从大爆炸到今天，138 亿年宇宙演化史的时间线",
    type: "website",
  },
};

export default function CosmologyTimelinePage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="cosmology"
        title="时间线"
        description="从大爆炸到今天约 138 亿年。年龄按基准宇宙学模型推算，各阶段可以重叠，节点之间的距离不代表时间长短。"
      />

      <section className="mb-16">
        <CosmicTimeline />
      </section>

      <div className="relative">
        <div className="bg-border-faint absolute top-0 bottom-0 left-4 w-px" />
        <div className="space-y-8">
          {COSMOLOGY_ERAS.map((era) => (
            <div key={era.id} className="relative pl-12">
              <div className="border-bg-deep bg-accent-blue absolute top-2 left-2.5 h-3 w-3 rounded-full border-2" />
              <div className="border-border-faint bg-bg-near border p-6">
                <p className="text-fg-secondary mb-1 text-sm">{era.timeRange}</p>
                <h2 className="text-fg-primary mb-2 text-xl font-bold">
                  {era.name.primary}
                  <span className="text-fg-muted ml-2 text-sm">{era.name.english}</span>
                </h2>
                <p className="text-fg-secondary mb-4 text-sm leading-relaxed">{era.description}</p>
                <div className="flex flex-wrap gap-2">
                  {era.keyEvents.map((event, i) => (
                    <span
                      key={i}
                      className="border-border-subtle text-fg-secondary border px-2 py-1 text-xs"
                    >
                      {event}
                    </span>
                  ))}
                </div>
                <ul
                  aria-label={`${era.name.primary}参考来源`}
                  className="mt-4 space-y-2 text-xs leading-relaxed"
                >
                  {era.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-cool underline underline-offset-2"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
