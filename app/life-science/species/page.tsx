import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { getSpeciesCatalog } from "@/lib/species-catalog";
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
  return <SpeciesClient entries={getSpeciesCatalog()} />;
}
