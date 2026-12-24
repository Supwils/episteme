import { BrandSeal } from "@/components/design/BrandSeal";
import { EXPLORE_ITEMS } from "@/components/nav-data";
import { ATLAS_LINES } from "@/lib/atlas";
import { getCluster } from "@/lib/domain-clusters";
import { DOMAIN_IDENTITIES } from "@/lib/domain-identity";
import { isSealDomain } from "@/lib/design/seals";
import { getSubjectNav } from "@/lib/subject-nav";
import { FooterBase, FooterBrand, FooterColumn, FooterLinks } from "./FooterParts";

/**
 * The footer every subject page shares: this subject's sections, its
 * neighbours in the same cluster, and the cross-subject entry points. The
 * sections come from lib/subject-nav, so they always match the header.
 */
export function DomainFooter({ subject }: { subject: string }) {
  const nav = getSubjectNav(subject);
  const identity = DOMAIN_IDENTITIES.find((domain) => domain.id === subject);
  if (!nav || !identity) return null;
  const neighbours = DOMAIN_IDENTITIES.filter(
    (domain) => domain.cluster === identity.cluster && domain.id !== subject
  );

  return (
    <footer
      data-domain-footer
      className="border-border-subtle print-hidden mt-16 border-t px-4 pt-10 pb-6 sm:px-6"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1.6fr)]">
          <div className="max-lg:col-span-2">
            <FooterBrand mark={<BrandSeal size={28} />}>
              {isSealDomain(subject) ? ATLAS_LINES[subject] : identity.description}
            </FooterBrand>
          </div>
          <FooterColumn
            title={nav.label}
            className="max-lg:col-span-2 [&_ul]:grid [&_ul]:grid-cols-2 [&_ul]:gap-x-6"
          >
            <FooterLinks links={[...nav.items, ...(nav.more ?? [])]} />
          </FooterColumn>
          <FooterColumn title={getCluster(identity.cluster).label}>
            <FooterLinks
              links={neighbours.map(({ id, title }) => ({ href: `/${id}`, label: title }))}
            />
          </FooterColumn>
          <FooterColumn
            title="探索"
            className="[&_ul]:gap-x-6 sm:[&_ul]:grid sm:[&_ul]:grid-cols-2"
          >
            <FooterLinks links={EXPLORE_ITEMS} />
          </FooterColumn>
        </div>
        <FooterBase />
      </div>
    </footer>
  );
}
