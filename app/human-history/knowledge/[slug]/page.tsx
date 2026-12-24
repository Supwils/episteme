import "@/components/markdown/prose.css";
import { withCanonicalPath } from "@/lib/article-canonical";
import Link from "next/link";
import { serializeJsonLd } from "@/lib/jsonld";
import { notFound } from "next/navigation";
import { getAllArticles, getArticleBySlug } from "@/lib/knowledge-base";
import {
  historyKnowledgeBlocks,
  historyKnowledgeInline,
  type HistoryKnowledgeBlock,
} from "@/lib/history-knowledge-markdown";
import { resolveWikiLink } from "@/lib/wiki-link-index";
import { SITE_URL } from "@/lib/constants";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { redirectIfMerged } from "@/lib/merged-articles";
import { isSafeHref } from "@/lib/urls";
import { matchMarkdownImage } from "@/lib/markdown-link";
import { MarkdownImage } from "@/components/markdown/image";
import { HISTORY_ACCENT } from "../../accent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return []; // On-demand SSG: build on first request, then cache until the next deployment
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  redirectIfMerged("/human-history/knowledge", slug);
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  const description = article.summary ?? article.excerpt;
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(article.title)}&section=human-history&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/human-history/knowledge/${slug}`, {
    title: `${article.title} — 知识库`,
    description,
    openGraph: {
      title: `${article.title} — 知识库`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

type LinkResolver = (target: string) => string | null;

function renderHistoryInline(text: string, resolveLink: LinkResolver): React.ReactNode {
  return historyKnowledgeInline(text).map((part, index) => {
    if (part.kind === "strong") {
      return (
        <strong key={index} className="md-strong">
          {part.text}
        </strong>
      );
    }
    if (part.kind !== "wiki" && part.kind !== "link") return part.text;
    const href =
      part.kind === "wiki"
        ? resolveWikiLink(part.target, "human-history")
        : resolveLink(part.target);
    return href ? (
      <Link
        key={index}
        href={href}
        className="text-accent-gold underline underline-offset-2 transition-opacity hover:opacity-80"
      >
        {part.text}
      </Link>
    ) : (
      part.text
    );
  });
}

function renderHistoryTable(rows: string[][], index: number, resolveLink: LinkResolver) {
  const [headers = [], ...body] = rows;
  return (
    <div
      key={index}
      tabIndex={0}
      role="region"
      aria-label="可横向滚动的数据表"
      className="md-table"
    >
      <table>
        <thead>
          <tr>
            {headers.map((cell, ci) => (
              <th key={ci}>{renderHistoryInline(cell, resolveLink)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci}>{renderHistoryInline(cell, resolveLink)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderHistoryBlock(
  block: HistoryKnowledgeBlock,
  index: number,
  resolveLink: LinkResolver
) {
  const inline = (text: string) => renderHistoryInline(text, resolveLink);
  switch (block.kind) {
    case "diagram":
      return (
        <pre
          key={index}
          tabIndex={0}
          className="border-border-faint bg-bg-elevated text-fg-primary my-6 overflow-x-auto border p-4 font-mono text-sm"
        >
          <code>{block.text}</code>
        </pre>
      );
    case "heading": {
      if (block.level === 4) {
        return (
          <h4 key={index} id={block.id} className="md-h4">
            {block.text}
          </h4>
        );
      }
      const Tag = `h${block.level}` as const;
      return (
        <div key={index} className={`md-heading md-heading--${Tag}`}>
          <Tag id={block.id} className={`md-${Tag} text-fg-primary`}>
            {block.text}
          </Tag>
        </div>
      );
    }
    case "quote":
      return (
        <blockquote key={index} className="md-quote">
          {block.lines.map((line, li) => (
            <p key={li}>{inline(line)}</p>
          ))}
        </blockquote>
      );
    case "rule":
      return (
        <div key={index} className="md-rule" aria-hidden>
          <span />
        </div>
      );
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag key={index} className="md-list" data-ordered={block.ordered || undefined}>
          {block.items.map((item, li) => (
            <li key={li}>{inline(item)}</li>
          ))}
        </Tag>
      );
    }
    case "table":
      return renderHistoryTable(block.rows, index, resolveLink);
    case "paragraph": {
      const image = matchMarkdownImage(block.text);
      if (image?.source === block.text) {
        return (
          <MarkdownImage key={index} src={image.src} alt={image.alt} accentColor={HISTORY_ACCENT} />
        );
      }
      return (
        <p key={index} className="md-p">
          {inline(block.text)}
        </p>
      );
    }
  }
}

function renderMarkdown(content: string, resolveLink: LinkResolver): React.ReactNode {
  return historyKnowledgeBlocks(content).map((block, index) =>
    renderHistoryBlock(block, index, resolveLink)
  );
}

export default async function KnowledgeArticlePage({ params }: Props) {
  const { slug } = await params;
  redirectIfMerged("/human-history/knowledge", slug);
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const allSlugs = new Set(getAllArticles().map((a) => a.slug));
  const currentDir = article.filePath.includes("/")
    ? article.filePath.slice(0, article.filePath.lastIndexOf("/"))
    : "";
  const resolveLink = (target: string): string | null => {
    if (isSafeHref(target)) return target.trim();
    if (!target.endsWith(".md")) return null;
    const stack = currentDir ? currentDir.split("/") : [];
    for (const seg of target.replace(/\.md$/, "").split("/")) {
      if (seg === "..") stack.pop();
      else if (seg && seg !== ".") stack.push(seg);
    }
    const exact = stack.join("--");
    if (allSlugs.has(exact)) return `/human-history/knowledge/${exact}`;
    const base = target.replace(/\.md$/, "").split("/").pop()!;
    const matches = [...allSlugs].filter((s) => s === base || s.endsWith(`--${base}`));
    return matches.length === 1 ? `/human-history/knowledge/${matches[0]}` : null;
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary ?? article.excerpt,
    url: `${SITE_URL}/human-history/knowledge/${slug}`,
    author: {
      "@type": "Organization",
      name: "Episteme · 格致",
    },
    publisher: {
      "@type": "Organization",
      name: "Episteme · 格致",
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/human-history/knowledge/${slug}`,
    },
    ...(article.updated ? { dateModified: article.updated } : {}),
    keywords: article.tags?.join(", ") || "",
  };

  const inRegionFolder = article.filePath.split("/").length > 2;
  const facts = [
    { label: "分类", value: article.eraLabel },
    { label: "时期", value: article.period },
    { label: "地区", value: inRegionFolder ? article.category : undefined },
    { label: "更新日期", value: article.updated },
  ].filter((row) => row.value);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />
      <ArticleLayout
        domain="human-history"
        backHref="/human-history/knowledge"
        backLabel="← 返回知识库"
        url={`/human-history/knowledge/${article.slug}`}
        accent={HISTORY_ACCENT}
        eyebrow={article.eraLabel}
        eyebrowMeta={article.period ? [article.period] : undefined}
        title={article.title}
        lede={article.summary}
        content={article.content}
        tags={article.tags}
        sidebar={
          <>
            <TableOfContents accentColor={HISTORY_ACCENT} />
            <SidebarCard title="条目信息">
              <SidebarFacts rows={facts} />
            </SidebarCard>
          </>
        }
      >
        <div className="md-prose">{renderMarkdown(article.content, resolveLink)}</div>
      </ArticleLayout>
    </>
  );
}
