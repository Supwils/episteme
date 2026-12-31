import type { Metadata } from "next";
import { Suspense } from "react";
import { KnowledgeGraphClient } from "./KnowledgeGraphClient";
import { GraphIndex } from "./GraphIndex";
import { SubjectMap } from "./SubjectMap";
import { withCanonicalPath } from "@/lib/article-canonical";
import { SITE_TOTALS } from "@/lib/site-stats";
import { subjectMap } from "@/lib/subject-map";
import "./globals.css";

export const metadata: Metadata = withCanonicalPath("/knowledge-graph", {
  title: "知识图谱 — Episteme · 格致",
  description: `探索 ${SITE_TOTALS.graphNodes} 个知识节点之间的关联网络，跨越 ${SITE_TOTALS.domains} 个学科`,
  openGraph: { type: "website" },
});

export default function KnowledgeGraphPage() {
  const map = <SubjectMap map={subjectMap()} totalNodes={SITE_TOTALS.graphNodes} />;
  return (
    <>
      {/* The fallback is what gets prerendered: the map reads without scripts. */}
      <Suspense fallback={map}>
        <KnowledgeGraphClient subjectMap={map} />
      </Suspense>
      <GraphIndex />
    </>
  );
}
