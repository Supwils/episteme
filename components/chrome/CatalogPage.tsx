import type { CSSProperties, ReactNode } from "react";
import {
  DomainSectionListBrowser,
  type SectionListBadge,
  type SectionListEntry,
} from "@/components/domain/DomainSectionListBrowser";
import { SectionLeadCard } from "@/components/domain/SectionLeadCard";
import { subjectMark } from "@/components/article/forms/marks";
import { getDomainIdentity } from "@/lib/domain-identity";
import { pigmentVar } from "@/lib/design/palette";
import { sectionLead } from "@/lib/section-leads";
import { PageHeader } from "./PageHeader";
import { PAGE_FRAME_CLASS } from "./page-frame";
import "@/components/article/forms/subject-mark.css";
import "./catalog-forms.css";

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
  const identity = getDomainIdentity(domain);
  const lead = sectionLead(domain, section);
  return (
    <div
      data-testid="domain-section-list"
      className={PAGE_FRAME_CLASS}
      data-subject={identity?.id}
      style={identity && ({ "--pigment": pigmentVar(identity.cluster) } as CSSProperties)}
    >
      <PageHeader
        domain={domain}
        title={title}
        description={description}
        actions={actions}
        mark={subjectMark(`/${domain}/${section}`)}
        className="catalog-header"
      />
      {children}
      {entries.length > 0 ? (
        <DomainSectionListBrowser
          domain={domain}
          section={section}
          accent={accent}
          entries={entries}
          badges={badges}
          unit={unit}
          lead={
            lead && (
              <SectionLeadCard
                domain={domain}
                section={section}
                accent={accent}
                lead={lead}
                entries={entries}
              />
            )
          }
        />
      ) : (
        <p className="border-border-subtle text-fg-secondary border-y py-10">
          这个板块还没有内容。
        </p>
      )}
    </div>
  );
}
