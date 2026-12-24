import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { subjectAccent } from "@/lib/design/domain-accent";
import { getAllDisorders } from "@/subjects/psychology/lib/mdx";

export const metadata: Metadata = {
  title: "心理障碍 — Episteme · 格致",
  description: "DSM分类体系中的主要心理障碍与诊断",
};

export default function DisordersPage() {
  const disorders = getAllDisorders();
  const categories = [...new Set(disorders.map((disorder) => disorder.category))];
  const entries = categories.flatMap((category) =>
    disorders
      .filter((disorder) => disorder.category === category)
      .map((disorder) => ({
        slug: disorder.slug,
        title: disorder.title,
        titleEn: disorder.title_en,
        excerpt: disorder.summary ?? extractExcerpt(disorder.content),
        tags: disorder.tags,
        category,
        info0: disorder.dsm_code && `DSM 编码 ${disorder.dsm_code}`,
      }))
  );

  return (
    <CatalogPage
      domain="psychology"
      section="disorders"
      title="心理障碍"
      description={`${entries.length} 种心理障碍的表现、成因和治疗，按类别排列。内容用于了解知识，不能代替诊断。`}
      accent={subjectAccent("psychology")}
      unit="种"
      entries={entries}
    />
  );
}
