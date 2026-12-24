import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import type { SectionListEntry } from "@/components/domain/DomainSectionListBrowser";
import { ERAS } from "@/subjects/history/lib/eras";
import { getRegionLabel } from "@/subjects/history/lib/events";
import {
  HISTORY_FIGURE_CATALOG,
  type HistoryFigureSummary,
} from "@/subjects/history/lib/history-catalog";
import { figureDomainLabel, formatLifespan } from "@/subjects/history/lib/labels";
import { HISTORY_ACCENT } from "../accent";

export const metadata: Metadata = {
  title: "历史人物 — 人类历史",
  description: "塑造文明进程的关键人物，按地区与时代交叉浏览。",
};

function toEntry(figure: HistoryFigureSummary, era: string): SectionListEntry {
  return {
    slug: encodeURIComponent(figure.name),
    title: figure.name,
    excerpt: figure.desc,
    tags: [figureDomainLabel(figure.domain), getRegionLabel(figure.region)],
    category: era,
    info0: formatLifespan(figure.birth, figure.death),
    people: figure.title,
  };
}

export default function FiguresPage() {
  const entries = ERAS.flatMap((era) =>
    HISTORY_FIGURE_CATALOG.filter((figure) => figure.era === era.id)
      .sort((a, b) => (a.birth ?? 0) - (b.birth ?? 0))
      .map((figure) => toEntry(figure, era.name))
  );

  return (
    <CatalogPage
      domain="human-history"
      section="figures"
      title="人物"
      description="每位人物都有生平、年表、成就与争议。按时代分组，组内按出生年份排列；可以搜索姓名、地区或领域。"
      accent={HISTORY_ACCENT}
      entries={entries}
      unit="位"
    />
  );
}
