import { DomainSectionListBrowser } from "@/components/domain/DomainSectionListBrowser";
import type {
  SectionListBadge,
  SectionListEntry,
} from "@/components/domain/DomainSectionListBrowser";
import { groupBacklinks } from "@/lib/backlinks";
import { DOMAINS } from "@/lib/data";
import { createKnowledgeSection } from "@/lib/knowledge-domain";
import { getSectionConfig, PRACTICE_SECTION } from "@/lib/new-domains";
import Link from "next/link";
import { notFound } from "next/navigation";

// Same accent source as <CrossDomainBadge> — the badge itself stays server-only
// (it reads the ~275 KB backlink index), so list cards receive precomputed
// dot colors as plain data for the client-side browser to render.
const ACCENT_BY_DOMAIN: Record<string, string> = Object.fromEntries(
  DOMAINS.map((d) => [d.id, d.glowColor])
);

export function DomainSectionList({ domain, section }: { domain: string; section: string }) {
  const sectionConfig = getSectionConfig(domain, section);
  if (!sectionConfig) notFound();

  const items = createKnowledgeSection(domain, section).getAll();
  const accent = sectionConfig.accent;
  const domainLabel = DOMAINS.find((entry) => entry.id === domain)?.title ?? domain;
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
    <div
      data-testid="domain-section-list"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-10 sm:py-14 lg:px-16"
    >
      <header className="mb-7 max-w-3xl">
        <Link
          href={`/${domain}#landing-sections`}
          className="text-brass-ink mb-3 inline-flex min-h-11 items-center gap-2 text-sm underline-offset-4 hover:underline"
        >
          <span aria-hidden="true">←</span> {domainLabel}板块目录
        </Link>
        <h1 className="font-display text-fg-primary text-[2.4rem] leading-tight tracking-tight md:text-[3.2rem]">
          {sectionConfig.label}
        </h1>
        <p className="text-fg-secondary mt-4 text-[15px] leading-relaxed">
          {sectionConfig.description}
        </p>
      </header>

      {items.length > 0 ? (
        <DomainSectionListBrowser
          domain={domain}
          section={section}
          accent={accent}
          entries={entries}
          badges={badges}
        />
      ) : (
        <div className="border-border-faint bg-bg-panel mt-12 border p-12 text-center">
          <p className="text-fg-muted font-mono text-[11px] tracking-[0.22em] uppercase">
            内容撰写中
          </p>
          <p className="text-fg-secondary mt-2 text-sm">本板块正在整理中。</p>
          <Link
            href={`/${domain}#landing-sections`}
            className="text-brass-ink mt-3 inline-flex min-h-11 items-center underline underline-offset-4"
          >
            浏览其他板块
          </Link>
        </div>
      )}
    </div>
  );
}
