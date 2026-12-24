import { formatYear } from "./format-year";

const FIGURE_DOMAINS: Record<string, string> = {
  politics: "政治治理",
  philosophy: "思想哲学",
  science: "科学医学",
  technology: "技术工程",
  culture: "文化艺术",
  economy: "经济商业",
  military: "军事",
};

export function figureDomainLabel(domain: string): string {
  return FIGURE_DOMAINS[domain] ?? domain;
}

export function formatLifespan(birth: number | null, death: number | null): string {
  if (birth === null && death === null) return "生卒年不详";
  const from = birth === null ? "生年不详" : formatYear(birth);
  // The catalogue records living people with no death year.
  if (death === null) return birth === null ? from : `生于${from}`;
  return `${from} — ${formatYear(death)}`;
}
