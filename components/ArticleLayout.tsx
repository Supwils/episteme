import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/components/ui/utils/cn";
import { ArticleExits } from "@/components/article/ArticleExits";
import { ArticleSidebar } from "@/components/ArticleSidebar";
import Breadcrumb from "@/components/Breadcrumb";
import { AskThisArticle } from "@/components/AskThisArticle";
import { ArticleTakeaway } from "@/components/ArticleTakeaway";
import { Backlinks } from "@/components/Backlinks";
import { ReadingModeControls } from "@/components/ReadingModeControls";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";
import { subjectMark } from "@/components/article/forms/marks";
import { deriveArticleDiscovery } from "@/lib/article-discovery";
import { readingMinutes } from "@/lib/reading-time";
import { sectionLabel, subjectTrail, type TrailItem } from "@/lib/subject-trail";
import { OfflineArticle } from "@/components/article/OfflineArticle";
import { getDomainIdentity } from "@/lib/domain-identity";
import { pigmentVar } from "@/lib/design/palette";
import "@/components/article/forms/subject-mark.css";
import "@/components/article/forms/article-forms.css";

/** Article + sticky sidebar. Wide screens center the pair so every subject
 *  shares one reading column instead of hugging the left edge. Title lives
 *  inside the same column as the body (not a full-bleed header). */
export const ARTICLE_BODY_ROW_CLASS =
  "flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-center";

export const ARTICLE_SURFACE_BASE_CLASS =
  "article-reading-surface min-w-0 flex-1 transition-[max-width] duration-300";

/** Default reading column: ~38 CJK chars/line at the 17px prose size. */
export const ARTICLE_SURFACE_CLASS = `${ARTICLE_SURFACE_BASE_CLASS} max-w-[40rem]`;

/** Title card inside the reading column. Custom shells should reuse this so
 *  h1 inset matches DomainArticle / FrontierArticleView. */
export const ARTICLE_HEADER_CLASS =
  "border-border-faint bg-bg-panel relative mb-7 overflow-hidden border p-4 min-[420px]:p-6 sm:mb-12 sm:p-8";

interface PrevNextLink {
  href: string;
  title: string;
}

interface ArticleLayoutProps {
  /** Full back-link text including any arrow, e.g. "← 返回概念列表". */
  backLabel: string;
  backHref: string;
  /**
   * This article's own path, e.g. `/economics/concepts/scarcity`. Required (not
   * derived from the pathname) so the ~275 KB backlink index is read on the
   * server instead of being shipped to the browser — and so a page that forgets
   * it fails to compile rather than silently losing its backlinks.
   */
  url: string;
  /**
   * Position trail. Derived from `url` (学科 › 板块 › 本篇) with the header's own
   * section name; only pages outside the 22 subjects pass their own.
   */
  trail?: readonly TrailItem[];
  /** Accent hex used for the header glow, eyebrow border and tag pills. */
  accent: string;
  /** Small uppercase label shown before the reading time (category/field). */
  eyebrow: string;
  /** Secondary mono labels shown after the eyebrow badge (period, region…). */
  eyebrowMeta?: readonly string[];
  title: string;
  titleEn?: string;
  /** Raw article text — reading time is derived from it. */
  content: string;
  /** Page-specific header content under the title (kept verbatim per type). */
  meta?: ReactNode;
  /** Short plain-text summary rendered under the title (frontier excerpt). */
  lede?: string;
  /**
   * Optional one-sentence takeaway. When omitted, derived from a 破除误解
   * section when present (T-READ-08).
   */
  takeaway?: string;
  tags?: readonly string[];
  /** The article body, rendered inside <article>. */
  children: ReactNode;
  /** Optional illustrated reading guide before the body. */
  plate?: ReactNode;
  /** Contents of the sticky sidebar (TOC + info cards). */
  sidebar: ReactNode;
  prev?: PrevNextLink | null;
  next?: PrevNextLink | null;
  prevLabel?: string;
  nextLabel?: string;
  /**
   * Overrides the article column max width. Defaults to `max-w-[40rem]`
   * (~38 CJK chars/line at the 17px prose size); the
   * focus/spacious reading modes narrow/widen it further via globals.css.
   */
  articleClassName?: string;
  /** Extra spacing class for the sidebar's inner wrapper. */
  sidebarClassName?: string;
}

/** A title this short fits on one line beside the section's drawing. */
const BESIDE_ART = 9;
/** The longest run of characters that still fits on one line of the widest title size. */
const TITLE_LINE = 12;

/** Whether every clause fits on a line, so punctuation alone gives enough places to break. */
const breaksAtPunctuation = (title: string) =>
  title.split(/(?<=[：，、。？！；—])|\s/).every((clause) => [...clause].length <= TITLE_LINE);

const words = new Intl.Segmenter("zh", { granularity: "word" });

/** A clause longer than a line may break between words, never inside one. */
function breakableTitle(title: string): ReactNode {
  if (breaksAtPunctuation(title)) return title;
  return Array.from(words.segment(title), ({ segment, index }) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      {segment}
    </Fragment>
  ));
}

function articleTrail(url: string, title: string, backHref: string, backLabel: string) {
  const [, domain = "", section = ""] = url.split("/");
  const label = sectionLabel(domain, section) ?? backLabel.replace(/^←\s*返回/, "");
  return subjectTrail(domain, { label, href: backHref }, title);
}

/**
 * The shared shell for every knowledge detail page: back link, breadcrumb,
 * header card, the two-column article + sticky sidebar row, and prev/next nav.
 * Extracted from ~29 detail pages that had copy-pasted (and slowly drifted)
 * this same skeleton. Page-specific markup lives in the `children` (article
 * body) and `sidebar` slots; the header is data-driven via props.
 */
export function ArticleLayout({
  backLabel,
  backHref,
  url,
  trail,
  accent,
  eyebrow,
  eyebrowMeta,
  title,
  titleEn,
  content,
  meta,
  lede,
  takeaway: takeawayProp,
  tags,
  children,
  plate,
  sidebar,
  prev,
  next,
  prevLabel = "上一篇",
  nextLabel = "下一篇",
  articleClassName = "max-w-[40rem]",
  sidebarClassName,
}: ArticleLayoutProps) {
  const readMinutes = readingMinutes(content);
  const identity = getDomainIdentity(url.split("/")[1] ?? "");
  const mark = subjectMark(url);
  const titleLength = [...title].length;
  const { takeaway, askPrompts } = deriveArticleDiscovery(content, takeawayProp);

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 sm:py-10">
      <ReadingProgressBar />
      <OfflineArticle url={url} />

      <div className={ARTICLE_BODY_ROW_CLASS}>
        <article
          className={cn(ARTICLE_SURFACE_BASE_CLASS, articleClassName)}
          data-subject={identity?.id}
          style={identity && { ["--pigment" as string]: pigmentVar(identity.cluster) }}
        >
          {/* One way back per width: the full trail wraps badly on a phone. */}
          <Link
            href={backHref}
            className="text-fg-secondary hover:text-accent-gold print-hidden mb-2 inline-flex min-h-11 items-center gap-2 text-sm transition-colors sm:hidden"
          >
            {backLabel}
          </Link>
          <Breadcrumb
            className="max-sm:hidden"
            items={trail ?? articleTrail(url, title, backHref, backLabel)}
          />
          <header className={cn(ARTICLE_HEADER_CLASS, "article-header")}>
            <span
              aria-hidden="true"
              className="article-header__rule"
              style={{ background: accent }}
            />
            <div
              className="article-header__body relative"
              data-beside={(mark && titleLength <= BESIDE_ART) || undefined}
            >
              {mark && (
                <div className="subject-mark" aria-hidden="true">
                  {mark}
                </div>
              )}
              <div className="article-header__enter article-header__meta mb-3 flex flex-wrap items-center gap-3">
                <span
                  className="border px-2.5 py-1 text-xs"
                  style={{
                    borderColor: `${accent}50`,
                    color: `color-mix(in oklab, ${accent} 42%, var(--color-fg-primary))`,
                  }}
                >
                  {eyebrow}
                </span>
                {eyebrowMeta?.map((m) => (
                  <span key={m} className="text-fg-muted text-[0.8125rem]">
                    {m}
                  </span>
                ))}
                <span className="text-fg-muted text-[0.8125rem]">约 {readMinutes} 分钟阅读</span>
              </div>
              <h1
                className="article-header__enter article-header__title font-display text-fg-primary mb-3 text-[2rem] leading-tight font-semibold tracking-tight md:text-[2.8rem]"
                style={{ ["--length" as string]: titleLength }}
              >
                {breakableTitle(title)}
              </h1>
              {titleEn && (
                <p className="article-header__enter article-header__en text-fg-muted font-display text-lg tracking-wide italic">
                  {titleEn}
                </p>
              )}
              {meta && <div className="text-fg-secondary mt-4">{meta}</div>}
              {lede && (
                <p className="article-header__lede text-fg-secondary mt-5 text-[1.0625rem] leading-[1.85]">
                  {lede}
                </p>
              )}
              {tags && tags.length > 0 && (
                <div className="article-header__tags mt-4 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-3 py-1 text-xs"
                      style={{
                        borderColor: `${accent}20`,
                        color: `color-mix(in oklab, ${accent} 42%, var(--color-fg-primary))`,
                        backgroundColor: `${accent}08`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <ReadingModeControls />
            </div>
          </header>
          <AskThisArticle prompts={askPrompts} accent={accent} />
          {plate}
          {children}
          {takeaway ? <ArticleTakeaway text={takeaway} accent={accent} /> : null}
        </article>
        <ArticleSidebar contentClassName={sidebarClassName}>{sidebar}</ArticleSidebar>
      </div>

      <ArticleExits
        url={url}
        content={content}
        next={next}
        prev={prev}
        nextLabel={nextLabel}
        prevLabel={prevLabel}
      />
      <Backlinks url={url} />
    </div>
  );
}
