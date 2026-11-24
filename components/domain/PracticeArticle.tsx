import "katex/dist/katex.min.css";
import { DomainArticle } from "@/components/domain/DomainArticle";
import type { DomainId } from "@/lib/domain-identity";
import { PRACTICE_SECTION } from "@/lib/new-domains";

export function PracticeArticle({ domain, slug }: { domain: DomainId; slug: string }) {
  return <DomainArticle domain={domain} section={PRACTICE_SECTION.key} slug={slug} />;
}
