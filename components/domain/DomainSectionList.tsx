import { subjectAccent } from "@/lib/design/domain-accent";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import type {
  SectionListBadge,
  SectionListEntry,
} from "@/components/domain/DomainSectionListBrowser";
import { groupBacklinks } from "@/lib/backlinks";
import { DOMAINS } from "@/lib/data";
import { createKnowledgeSection } from "@/lib/knowledge-domain";
import { getSectionConfig, PRACTICE_SECTION } from "@/lib/new-domains";
import { notFound } from "next/navigation";

// Same accent source as <CrossDomainBadge> — the badge itself stays server-only
// (it reads the ~275 KB backlink index), so list cards receive precomputed
// dot colors as plain data for the client-side browser to render.
const ACCENT_BY_DOMAIN: Record<string, string> = Object.fromEntries(
  DOMAINS.map((d) => [d.id, d.glowColor])
);

export function DomainSectionList({
  domain,
  section,
  actions,
}: {
  domain: string;
  section: string;
  actions?: React.ReactNode;
}) {
  const sectionConfig = getSectionConfig(domain, section);
  if (!sectionConfig) notFound();

  const items = createKnowledgeSection(domain, section).getAll();
  const defaultCategory = section === PRACTICE_SECTION.key ? "基础练习" : sectionConfig.label;

  const entries: SectionListEntry[] = items.map((item) => ({
    slug: item.slug,
    title: item.title,
    titleEn: item.titleEn,
    excerpt: item.excerpt,
    tags: item.tags,
    category: item.category || defaultCategory,
    info0: item.info[0]?.value,
  }));

  const badges: Record<string, SectionListBadge> = {};
  for (const item of items) {
    const { crossDomain } = groupBacklinks(`/${domain}/${section}/${item.slug}`);
    if (crossDomain.length > 0) {
      badges[item.slug] = {
        colors: crossDomain.map((g) => ACCENT_BY_DOMAIN[g.domain] ?? "currentColor"),
        count: crossDomain.length,
        names: crossDomain.map((g) => g.label).join("、"),
      };
    }
  }

  return (
    <CatalogPage
      domain={domain}
      section={section}
      title={sectionConfig.label}
      description={sectionConfig.description}
      actions={actions}
      accent={subjectAccent(domain)}
      entries={entries}
      badges={badges}
    />
  );
}
