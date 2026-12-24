import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { getSpeciesCatalog } from "@/lib/species-catalog";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import SpeciesClient from "./SpeciesClient";

const description = "查找生命演化中的代表性物种与化石，按年代和存续情况浏览专题。";

export const metadata: Metadata = withCanonicalPath("/life-science/species", {
  title: "物种图鉴 — 生命科学 — Episteme · 格致",
  description,
  openGraph: {
    title: "物种图鉴 — 生命科学",
    description,
    type: "website",
  },
});

export default function SpeciesPage() {
  const entries = getSpeciesCatalog();
  const essays = entries.filter(({ hasEssay }) => hasEssay).length;

  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="life-science"
        title="物种图鉴"
        description={`${entries.length} 条物种与演化记录，其中 ${essays} 条有专题正文。可以按年代和存续情况筛选，也可以选几条并排对照。`}
      />
      <SpeciesClient entries={entries} />
    </div>
  );
}
