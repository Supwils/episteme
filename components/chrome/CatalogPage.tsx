import type { ReactNode } from "react";
import {
  DomainSectionListBrowser,
  type SectionListBadge,
  type SectionListEntry,
} from "@/components/domain/DomainSectionListBrowser";
import { PageHeader } from "./PageHeader";
import { PAGE_FRAME_CLASS } from "./page-frame";

/**
 * A subject's section index: header plus the searchable, filterable catalogue.
 * Pages map their loader's records to entries; order of entries decides the
 * order of categories.
 */
export function CatalogPage({
  domain,
  section,
  title,
  description,
  actions,
  accent,
  entries,
  badges = {},
  unit = "篇",
  children,
}: {
  domain: string;
  section: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  accent: string;
  entries: SectionListEntry[];
  badges?: Record<string, SectionListBadge>;
  /** Counter word: 篇, 位, 个… */
  unit?: string;
  /** Rendered between the header and the catalogue. */
  children?: ReactNode;
}) {
  return (
    <div data-testid="domain-section-list" className={PAGE_FRAME_CLASS}>
      <PageHeader domain={domain} title={title} description={description} actions={actions} />
      {children}
      {entries.length > 0 ? (
        <DomainSectionListBrowser
          domain={domain}
          section={section}
          accent={accent}
          entries={entries}
          badges={badges}
          unit={unit}
        />
      ) : (
        <p className="border-border-subtle text-fg-secondary border-y py-10">
          这个板块还没有内容。
        </p>
      )}
    </div>
  );
}
