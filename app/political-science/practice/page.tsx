import type { Metadata } from "next";
import { DomainSectionList } from "@/components/domain/DomainSectionList";
import { withCanonicalPath } from "@/lib/article-canonical";
import { DOMAIN_BY_ID } from "@/lib/domain-identity";
import { PRACTICE_SECTION } from "@/lib/new-domains";

const domain = "political-science";

export const metadata: Metadata = withCanonicalPath(`/${domain}/practice`, {
  title: `${PRACTICE_SECTION.label} — ${DOMAIN_BY_ID[domain].title} — Episteme · 格致`,
  description: PRACTICE_SECTION.description,
});

export default function PracticePage() {
  return <DomainSectionList domain={domain} section={PRACTICE_SECTION.key} />;
}
