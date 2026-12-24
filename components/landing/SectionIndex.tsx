import type { ReactNode } from "react";
import Link from "next/link";
import { SearchQueryInput } from "@/components/search/SearchQueryInput";

export type LandingSection = {
  href: string;
  label: string;
  description: string;
  count?: number;
  /** The kind of interactive view, e.g. 「时间线」 or 「地图」. */
  tag?: string;
};

type SectionMark = (section: LandingSection, index: number) => ReactNode;

function SectionLinks({ sections, mark }: { sections: LandingSection[]; mark?: SectionMark }) {
  return (
    <ul className="section-index">
      {sections.map((section, index) => (
        <li key={section.href}>
          <Link href={section.href} className="section-index__card">
            {mark ? (
              <span className="section-index__mark" aria-hidden="true">
                {mark(section, index)}
              </span>
            ) : null}
            <span className="section-index__head">
              <span className="section-index__label">{section.label}</span>
              <span className="section-index__count">
                {section.tag ?? (section.count !== undefined ? `${section.count} 篇` : "")}
              </span>
            </span>
            <span className="section-index__line">{section.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SectionIndex({
  sections,
  domain,
  domainLabel,
  mark,
}: {
  sections: LandingSection[];
  domain: string;
  domainLabel: string;
  mark?: SectionMark;
}) {
  if (sections.length === 0) return null;
  const articles = sections.filter((section) => !section.tag);
  const explorations = sections.filter((section) => section.tag);
  const searchLabel = `搜索${domainLabel}文章`;
  return (
    <section className="landing-block" aria-labelledby="landing-sections">
      <div className="section-index__bar">
        <h2 id="landing-sections" className="landing-block__title">
          板块目录
        </h2>
        <form
          action="/search"
          role="search"
          aria-label={searchLabel}
          className="section-index__search"
        >
          <input type="hidden" name="domain" value={domain} />
          <SearchQueryInput
            type="search"
            name="q"
            aria-label={searchLabel}
            placeholder={searchLabel}
            required
          />
          <button type="submit">搜索</button>
        </form>
      </div>
      {articles.length > 0 && <SectionLinks sections={articles} mark={mark} />}
      {explorations.length > 0 && (
        <>
          <h3 className="section-index__subtitle">互动探索</h3>
          <SectionLinks sections={explorations} mark={mark} />
        </>
      )}
    </section>
  );
}
