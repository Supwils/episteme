import { BrandSeal } from "@/components/design/BrandSeal";
import { Seal } from "@/components/design/Seal";
import { SubjectHeader } from "@/components/SubjectHeader";
import { DOMAINS } from "@/lib/data";
import { pigmentVar } from "@/lib/design/palette";
import { isSealDomain } from "@/lib/design/seals";
import { getSubjectNav } from "@/lib/subject-nav";

/**
 * Server shell for the shared subject header: resolves this subject's
 * navigation and renders its seal here, so the client header receives one
 * subject's tabs as props and the seal's glyph outline as markup, instead of
 * bundling every domain's configuration as client JS on every domain page.
 */
export function DomainHeader({ subject }: { subject: string }) {
  const nav = getSubjectNav(subject);
  if (!nav) return null;
  const cluster = DOMAINS.find((domain) => domain.id === subject)?.cluster;
  const accent = cluster ? pigmentVar(cluster) : "var(--color-accent-gold)";
  const mark = isSealDomain(subject) ? (
    <Seal domain={subject} size={22} color={accent} label={false} />
  ) : null;
  return (
    <SubjectHeader nav={nav} accent={accent} brandMark={<BrandSeal size={26} />} mark={mark} />
  );
}
