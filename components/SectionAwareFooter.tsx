"use client";

import { usePathname } from "next/navigation";
import { FooterBase, FooterBrand, FooterColumn, FooterLinks } from "./chrome/FooterParts";
import { EXPLORE_ITEMS } from "./nav-data";
import { DOMAIN_IDENTITIES } from "../lib/domain-identity";
import { getClustersWithDomains } from "../lib/domain-clusters";
import { SECTION_SHELL_PREFIXES } from "../lib/urls";

const clusters = getClustersWithDomains(DOMAIN_IDENTITIES);

/** The portal footer. Subject pages render chrome/DomainFooter instead. */
export function SectionAwareFooter({ brandMark }: { brandMark?: React.ReactNode }) {
  const pathname = usePathname();
  const inSection = SECTION_SHELL_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (inSection) return null;

  return (
    <footer className="bg-bg-base border-border-subtle border-t px-4 pt-10 pb-6 sm:px-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,3fr)_minmax(0,1fr)]">
          <FooterBrand mark={brandMark}>
            各门学科的文章、图谱和互动实验，写给想把一件事弄明白的人。
          </FooterBrand>
          <FooterColumn title="知识领域">
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
              {clusters.map((cluster) => (
                <div key={cluster.id}>
                  <p className="text-fg-muted mb-2 text-xs">{cluster.label}</p>
                  <FooterLinks
                    links={cluster.domains.map(({ id, title }) => ({
                      href: `/${id}`,
                      label: title,
                    }))}
                  />
                </div>
              ))}
            </div>
          </FooterColumn>
          <FooterColumn title="探索">
            <FooterLinks links={EXPLORE_ITEMS} />
          </FooterColumn>
        </div>
        <FooterBase />
      </div>
    </footer>
  );
}
