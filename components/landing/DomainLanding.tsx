import type { ReactNode } from "react";
import Link from "next/link";
import { Seal } from "@/components/design/Seal";
import { SITE_URL } from "@/lib/constants";
import { serializeJsonLd } from "@/lib/jsonld";
import { SpecimenPlate } from "@/components/design/SpecimenPlate";
import { DOMAINS } from "@/lib/data";
import { visualLinksForDomain } from "@/content/visual-reading";
import { getCluster } from "@/lib/domain-clusters";
import { pigmentVar } from "@/lib/design/palette";
import { isSealDomain } from "@/lib/design/seals";
import { loadImageManifest } from "@/lib/image-rights";
import { DOMAIN_HOME_COVERS, domainHomeCoverId } from "@/lib/domain-home-covers";
import { domainSpine } from "@/lib/domain-spine";
import { domainCluster } from "@/lib/knowledge-geometry";
import { createFrontier } from "@/lib/frontier";
import { LAB_CATALOG_PATH, LAB_GROUPS } from "@/lib/lab-catalog";
import { formatCollection, getDomainStats } from "@/lib/site-stats";
import { VISUAL_READING_PATH } from "@/lib/visual-reading-path";
import { DomainBridges } from "./DomainBridges";
import { LandingDigest, type DigestItem } from "./LandingDigest";
import { MiniAstrolabe } from "./MiniAstrolabe";
import { SectionIndex, type LandingSection } from "./SectionIndex";
import { SpineAscent } from "./SpineAscent";
import "./landing.css";

const FRONTIER_ITEMS = 4;
const FEATURED_VISUAL_READS = 4;
const COVER_SIZES = {
  panorama: "(min-width: 1280px) 610px, (min-width: 800px) 52vw, 100vw",
  folio: "(min-width: 1280px) 510px, (min-width: 800px) 46vw, 100vw",
  study: "(min-width: 1280px) 455px, (min-width: 800px) 42vw, 100vw",
};

export type DomainLandingProps = {
  /** Route id, e.g. `law`. */
  domain: string;
  /** One or two sentences under the guiding question. */
  lede: string;
  /** Counts for the hero line, already formatted. Defaults to site-stats. */
  stats?: string[];
  sections: LandingSection[];
  recent?: DigestItem[];
  /** Defaults to the domain's first four frontier articles. */
  frontier?: DigestItem[];
  /** Overrides the learning spine's question as the headline. */
  question?: string;
  /** The domain's own module (timeline, tree, 3D, map…), between sections and digest. */
  children?: ReactNode;
};

/**
 * 统一的学科首页骨架（T-DESIGN-05）：引导问题做标题、标本图版与小星盘、学习主线、
 * 板块、学科专属模块、最近更新与前沿、与其他领域的桥。全部服务端渲染，没有滚动
 * 揭示——内容不等动画。
 */
export function DomainLanding({
  domain,
  lede,
  stats,
  sections,
  recent = [],
  frontier,
  question,
  children,
}: DomainLandingProps) {
  const entry = DOMAINS.find((item) => item.id === domain);
  const cluster = domainCluster(domain);
  if (!entry || !cluster || !isSealDomain(domain)) {
    throw new Error(`DomainLanding: unknown domain "${domain}"`);
  }
  const spine = domainSpine(domain);
  const frontierArticles = createFrontier(domain).getAllArticles();
  const domainStats = getDomainStats(domain);
  const heroStats =
    stats ??
    [
      `${domainStats.articles} 篇文章`,
      ...domainStats.collections.map(formatCollection),
      frontierArticles.length > 0 ? `${frontierArticles.length} 篇前沿` : "",
    ].filter(Boolean);
  const frontierDigest =
    frontier ??
    frontierArticles.slice(0, FRONTIER_ITEMS).map((article) => ({
      href: `/${domain}/frontier/${article.slug}`,
      title: article.title,
      meta: article.horizon,
    }));
  const headline = question ?? entry.question ?? spine?.question ?? entry.description;
  const pigment = pigmentVar(cluster);
  const startingPoint = spine?.steps[0];
  const labCount = LAB_GROUPS.find((group) => group.id === domain)?.labs.length ?? 0;
  const clusterLabel = getCluster(cluster).label;
  const cover = DOMAIN_HOME_COVERS[domain];
  const visualReads = visualLinksForDomain(domain);
  const coverImage = loadImageManifest()[domainHomeCoverId(domain)];
  const coverVariant = coverImage?.variants[0];
  const coverSources = coverImage?.variants
    .map(({ file, width }) => `/images/${file} ${width}w`)
    .join(", ");

  return (
    <div className="landing" style={{ ["--landing-pigment" as string]: pigment }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: entry.title,
            alternateName: entry.titleEn,
            url: `${SITE_URL}/${domain}`,
            description: headline,
            isPartOf: { "@type": "WebSite", name: "Episteme · 格致", url: SITE_URL },
          }),
        }}
      />
      <header className="landing-hero" data-cover={coverVariant ? cover.layout : undefined}>
        <div className="landing-hero__text">
          <h1 className="landing-hero__title">
            <Seal domain={domain} size={40} label={false} />
            <span>{entry.title}</span>
            <span className="landing-hero__en" lang="en">
              {entry.titleEn}
            </span>
          </h1>
          <p className="landing-hero__question">{headline}</p>
          <p className="landing-hero__lede">{lede}</p>
          {startingPoint && (
            <Link href={startingPoint.url} className="landing-start">
              <span>
                <small>从这篇读起</small>
                <strong>{startingPoint.label}</strong>
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
          {labCount > 0 && (
            <Link
              href={`${LAB_CATALOG_PATH}?subject=${encodeURIComponent(domain)}`}
              prefetch={false}
              className="text-brass-ink mt-1 flex min-h-10 w-fit items-center gap-2 text-sm underline underline-offset-4"
            >
              查看本学科的 {labCount} 项互动实验 <span aria-hidden="true">→</span>
            </Link>
          )}
          {heroStats.length > 0 ? (
            <p className="landing-hero__stats">{heroStats.join(" · ")}</p>
          ) : null}
        </div>
        <div className="landing-hero__figure" data-landing-plate={domain}>
          {coverImage && coverVariant && (
            <figure className="landing-cover">
              {/* The registered WebP variants are generated at build time. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="landing-cover__image"
                src={`/images/${coverVariant.file}`}
                srcSet={coverSources}
                sizes={COVER_SIZES[cover.layout]}
                width={coverImage.width}
                height={coverImage.height}
                alt={cover.alt}
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="landing-cover__caption">
                <Link className="landing-cover__read" href={cover.href} prefetch={false}>
                  <span>{cover.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <span className="landing-cover__credit">{coverImage.title}</span>
              </figcaption>
            </figure>
          )}
          <div className="landing-hero__instruments">
            <SpecimenPlate
              domain={domain}
              accent={pigment}
              className="landing-hero__plate"
              animate={!coverVariant}
            />
            <MiniAstrolabe domain={domain} clusterLabel={clusterLabel} />
          </div>
        </div>
      </header>

      {visualReads.slice(0, FEATURED_VISUAL_READS).map((visualRead) => (
        <Link
          key={visualRead.href}
          className="landing-visual-read"
          href={visualRead.href}
          prefetch={false}
        >
          <small>{visualRead.kind}</small>
          <strong>{visualRead.title}</strong>
          <span aria-hidden="true">→</span>
        </Link>
      ))}

      {visualReads.length > FEATURED_VISUAL_READS && (
        <Link
          className="landing-visual-index"
          href={`${VISUAL_READING_PATH}#visual-${domain}`}
          prefetch={false}
        >
          查看本学科全部 {visualReads.length} 篇图解 <span aria-hidden="true">→</span>
        </Link>
      )}

      <nav aria-label={`${entry.title}页内导航`} className="landing-contents">
        {spine && spine.steps.length >= 2 && <a href="#landing-spine">学习主线</a>}
        <a href="#landing-sections">板块目录</a>
        {recent.length > 0 && <a href="#landing-recent">最近更新</a>}
        {frontierDigest.length > 0 && <a href="#landing-frontier">研究前沿</a>}
        {domainStats.bridges.some((bridge) => isSealDomain(bridge.domain)) && (
          <a href="#landing-bridges">跨学科阅读</a>
        )}
      </nav>
      {spine ? (
        <SpineAscent
          steps={spine.steps}
          question={headline === spine.question ? undefined : spine.question}
        />
      ) : null}
      <SectionIndex domain={domain} domainLabel={entry.title} sections={sections} />
      {children}
      <LandingDigest domain={domain} recent={recent} frontier={frontierDigest} />
      <DomainBridges bridges={domainStats.bridges} />
    </div>
  );
}
