import { notFound } from "next/navigation";
import Link from "next/link";
import { createKnowledgeSection } from "@/lib/knowledge-domain";
import { ARTICLE_INTERACTIVES, articleInteractiveAnchor } from "@/lib/article-interactives";
import { createFrontier } from "@/lib/frontier";
import { getDomainConfig, getSectionConfig, PRACTICE_SECTION } from "@/lib/new-domains";
import { getDomainIdentity } from "@/lib/domain-identity";
import { COGNITIVE_NODES } from "@/lib/cognitive-nodes";
import { resolveWikiLink } from "@/lib/wiki-link-index";
import { ArticleLayout } from "@/components/ArticleLayout";
import { TableOfContents } from "@/components/TableOfContents";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { DomainArticleExtras } from "@/components/domain/DomainArticleExtras";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedContent from "@/components/RelatedContent";
import { DomainLabInvite } from "@/components/domain/DomainLabInvite";
import type { Domain } from "@/lib/cross-domain-refs";
import { SITE_URL } from "@/lib/constants";
import { articleDateOnly } from "@/lib/content-utils";
import { serializeJsonLd, createArticleJsonLd } from "@/lib/jsonld";
import { bibliographyToJsonLd } from "@/lib/citations";
import { getNarration } from "@/lib/narration";
import { NarrationButton } from "@/components/narration/NarrationButton";

type RelatedLink = { slug: string; href: string; title: string };

// `related:` slugs can point to any section of the domain (or a frontier `.md`),
// not just the current one — so resolve them against a domain-wide index instead
// of the current section, or cross-section links (e.g. an institution → a frontier
// piece) silently vanish. Cached per domain since it scans every section's files.
const domainRelatedIndexCache = new Map<string, Map<string, RelatedLink>>();

function getDomainRelatedIndex(domain: string): Map<string, RelatedLink> {
  const cached = domainRelatedIndexCache.get(domain);
  if (cached) return cached;
  const index = new Map<string, RelatedLink>();
  const config = getDomainConfig(domain);
  for (const sec of [...(config?.sections ?? []), PRACTICE_SECTION]) {
    for (const item of createKnowledgeSection(domain, sec.key).getAll()) {
      if (!index.has(item.slug)) {
        index.set(item.slug, {
          slug: item.slug,
          href: `/${domain}/${sec.key}/${item.slug}`,
          title: item.title,
        });
      }
    }
  }
  for (const fa of createFrontier(domain).getAllArticles()) {
    if (!index.has(fa.slug)) {
      index.set(fa.slug, {
        slug: fa.slug,
        href: `/${domain}/frontier/${fa.slug}`,
        title: fa.title,
      });
    }
  }
  domainRelatedIndexCache.set(domain, index);
  return index;
}

function resolvePracticeRelated(slug: string, domain: string): RelatedLink | undefined {
  const href = resolveWikiLink(slug, domain);
  if (!href?.startsWith(`/${domain}/`)) return;
  const node = COGNITIVE_NODES.find(
    (node) => node.url === href && (node.slug === slug || node.slug?.endsWith(`--${slug}`))
  );
  if (node) return { slug, href, title: node.label };
}

export function DomainArticle({
  domain,
  section,
  slug,
  afterOpeningSection,
  renderPlate,
}: {
  domain: string;
  section: string;
  slug: string;
  afterOpeningSection?: React.ReactNode;
  renderPlate?: (url: string) => React.ReactNode;
}) {
  const domainLabel = getDomainConfig(domain)?.label ?? getDomainIdentity(domain)?.title;
  const sectionConfig = getSectionConfig(domain, section);
  if (!domainLabel || !sectionConfig) notFound();

  const knowledge = createKnowledgeSection(domain, section);
  const article = knowledge.getBySlug(slug);
  if (!article) notFound();
  const interactive = ARTICLE_INTERACTIVES.find((entry) => entry.id === article.interactive);

  const all = knowledge.getAll();
  const currentIndex = all.findIndex((a) => a.slug === article.slug);
  // -1 (slug normalised differently from the file name) must not alias to all[0].
  const prev = currentIndex > 0 ? all[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < all.length - 1 ? all[currentIndex + 1] : null;
  const accent = sectionConfig.accent;

  const relatedIndex = getDomainRelatedIndex(domain);
  const related: RelatedLink[] = [];
  for (const relSlug of article.related) {
    if (relSlug === article.slug) continue;
    const hit =
      relatedIndex.get(relSlug) ??
      (section === PRACTICE_SECTION.key ? resolvePracticeRelated(relSlug, domain) : undefined);
    if (hit && !related.some((r) => r.slug === hit.slug)) related.push(hit);
    if (related.length >= 5) break;
  }

  const url = `/${domain}/${section}/${article.slug}`;
  const narration = getNarration(domain, section, article.slug);

  const jsonLd = createArticleJsonLd({
    title: article.title,
    description:
      section === PRACTICE_SECTION.key ? article.excerpt : article.titleEn || article.title,
    url: `${SITE_URL}${url}`,
    dateModified: articleDateOnly(article.updated),
    keywords: [article.title, article.category, ...article.tags].filter((k): k is string =>
      Boolean(k)
    ),
    citations: bibliographyToJsonLd(article.content),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleLayout
        domain={domain}
        backHref={`/${domain}/${section}`}
        url={url}
        plate={renderPlate?.(url)}
        backLabel={`← 返回${sectionConfig.label}`}
        breadcrumb={
          <Breadcrumb
            items={[
              { label: domainLabel, href: `/${domain}` },
              { label: sectionConfig.label, href: `/${domain}/${section}` },
              { label: article.title },
            ]}
          />
        }
        accent={accent}
        eyebrow={article.category || sectionConfig.label}
        eyebrowMeta={article.info[0] ? [article.info[0].value] : undefined}
        title={article.title}
        titleEn={article.titleEn || undefined}
        content={article.content}
        lede={article.summary}
        takeaway={article.keyInsight}
        tags={article.tags}
        prev={prev ? { href: `/${domain}/${section}/${prev.slug}`, title: prev.title } : null}
        next={next ? { href: `/${domain}/${section}/${next.slug}`, title: next.title } : null}
        sidebar={
          <>
            <TableOfContents accentColor={accent} />
            {article.info.length > 0 && (
              <div className="border-border-faint border p-4">
                <h3 className="text-fg-muted mb-3 font-mono text-[10px] tracking-[0.22em] uppercase">
                  条目信息
                </h3>
                <dl className="space-y-3 text-sm">
                  {article.info.map((row) => (
                    <div key={row.label}>
                      <dt className="text-fg-muted font-mono text-[9px] tracking-[0.18em] uppercase">
                        {row.label}
                      </dt>
                      <dd className="text-fg-primary mt-0.5">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {related.length > 0 && (
              <div className="border-border-faint mt-4 border p-4">
                <h3 className="text-fg-muted mb-3 font-mono text-[10px] tracking-[0.22em] uppercase">
                  相关条目
                </h3>
                <div className="space-y-2">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={r.href}
                      className="group flex items-center gap-2 transition-colors"
                    >
                      <div
                        className="h-4 w-0.5 rounded-full opacity-40 transition-opacity group-hover:opacity-70"
                        style={{ backgroundColor: accent }}
                      />
                      <span className="text-fg-secondary group-hover:text-accent-gold text-sm transition-colors">
                        {r.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </>
        }
      >
        {narration && (
          <NarrationButton
            id={`${domain}/${section}/${article.slug}`}
            title={narration.title}
            script={narration.script}
            audioUrl={narration.audioUrl}
            accent={accent}
          />
        )}
        {interactive && (
          <a
            href={`#${articleInteractiveAnchor(interactive.id)}`}
            className="text-fg-secondary hover:text-fg-primary mb-4 inline-flex min-h-9 items-center gap-2 text-sm underline underline-offset-4"
          >
            跳到{interactive.title}
            <span aria-hidden="true">↓</span>
          </a>
        )}
        <MarkdownRenderer
          content={article.content}
          accentColor={accent}
          domain={domain}
          afterOpeningSection={afterOpeningSection}
        />
        {article.molecule || article.interactive ? (
          <DomainArticleExtras
            accent={accent}
            interactive={article.interactive}
            molecule={article.molecule}
            title={article.title}
          />
        ) : null}
        <DomainLabInvite domain={domain} section={section} slug={article.slug} />
        <RelatedContent slug={article.slug} domain={domain as Domain} entityId={article.slug} />
      </ArticleLayout>
    </>
  );
}
