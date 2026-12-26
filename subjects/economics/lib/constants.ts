import { subjectAccent } from "@/lib/design/domain-accent";

/** The header's own accent. Server-only: subject-nav loads every domain's configuration. */
export const ECONOMICS_ACCENT = subjectAccent("economics");

/** Frontmatter mixes "1979-至今", "1890s-present" and "1817-1941". */
export function formatPeriod(period: string): string {
  return period
    .replace(/(\d{4})s/g, "$1 年代")
    .replace(/(\d{4})-(?:present|至今)$/, "$1 年至今")
    .replace(/-(?:present|至今)$/, "至今")
    .replace(/(\d{4})-(\d{4})/, "$1–$2");
}

/** Teaching order for the concepts index. A category missing here follows these, "其他" last. */
const CONCEPT_CATEGORY_ORDER: readonly string[] = [
  "微观经济学",
  "宏观经济学",
  "货币与金融",
  "劳动与收入分配",
  "博弈与信息",
  "行为与决策",
  "公共与制度经济学",
  "发展与增长",
  "数据与方法",
];

/** Order category names by CONCEPT_CATEGORY_ORDER; unknowns after, "其他" last. */
export function orderConceptCategories(categories: Iterable<string>): string[] {
  const rest = new Set(categories);
  const ordered: string[] = [];
  for (const cat of CONCEPT_CATEGORY_ORDER) {
    if (rest.delete(cat)) ordered.push(cat);
  }
  const hasOther = rest.delete("其他");
  const extras = [...rest].sort((a, b) => a.localeCompare(b, "zh-Hans-CN"));
  return hasOther ? [...ordered, ...extras, "其他"] : [...ordered, ...extras];
}
