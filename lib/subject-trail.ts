import { getDomainIdentity } from "@/lib/domain-identity";
import { getSubjectNav } from "@/lib/subject-nav";

export type TrailItem = { label: string; href?: string };

/** The header's own label for a section, so tabs, trail and page agree on one name. */
export function sectionLabel(domain: string, section: string): string | undefined {
  const nav = getSubjectNav(domain);
  const href = `/${domain}/${section}`;
  return [...(nav?.items ?? []), ...(nav?.more ?? [])].find((item) => item.href === href)?.label;
}

/** 学科 › 板块 › 当前页. Server-only: subject-nav loads every domain's configuration. */
export function subjectTrail(
  domain: string,
  section?: { label: string; href: string },
  title?: string
): TrailItem[] {
  const subject = getDomainIdentity(domain);
  return [
    ...(subject ? [{ label: subject.title, href: `/${domain}` }] : []),
    ...(section ? [title ? section : { label: section.label }] : []),
    ...(title ? [{ label: title }] : []),
  ];
}
