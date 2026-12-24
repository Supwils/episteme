import type { Metadata } from "next";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import { TIMELINE } from "@/subjects/philosophy/lib/timeline-data";
import PhilosophyTimelineClient from "./PhilosophyTimelineClient";

export const metadata: Metadata = {
  title: "哲学时间线 — 哲学思想 — Episteme · 格致",
  description: "从古希腊到当代的哲学思想发展时间线，浏览重要思想事件",
  openGraph: {
    title: "哲学时间线 — 哲学思想",
    description: "从古希腊到当代的哲学思想发展时间线，浏览重要思想事件",
    type: "website",
  },
};

export default function TimelinePage() {
  const figures = new Set(TIMELINE.flatMap((event) => event.figures));

  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="philosophy"
        title="时间线"
        description={`从泰勒斯到今天关于 AI 意识的争论，按年份排开 ${TIMELINE.length} 件事，涉及 ${figures.size} 位人物。点选人名，只看和他有关的事件。`}
        actions={<CatalogAction href="/philosophy/thinkers">按哲学家阅读思想史</CatalogAction>}
      />
      <PhilosophyTimelineClient />
    </div>
  );
}
