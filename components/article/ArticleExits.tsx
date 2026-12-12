import Link from "next/link";
import { Glyph } from "@/components/design/Glyph";
import { Seal } from "@/components/design/Seal";
import { pigmentVar } from "@/lib/design/palette";
import { isSealDomain, DOMAIN_SEALS } from "@/lib/design/seals";
import { domainCluster } from "@/lib/knowledge-geometry";
import { KNOWLEDGE_LEVELS } from "@/lib/knowledge-levels";
import { sidewaysExit, upwardExit, type Exit } from "@/lib/article-exits";
import { readingPathChaptersFor } from "@/lib/reading-paths";
import { summitLocateForUrl } from "@/lib/summit-url";
import { summitNodeHref } from "@/lib/summit-anchor";
import { ReadingPathJoinLink } from "./ReadingPathJoinLink";
import { ReadingPathNoScriptNav } from "./ReadingPathNoScriptNav";

type Direction = { key: string; word: string; note: string; exit: Exit };
const minorLink = "text-fg-secondary hover:text-fg-primary focus-visible:text-fg-primary";

function DomainMark({ domain }: { domain?: string }) {
  const cluster = domain ? domainCluster(domain) : null;
  if (!domain || !isSealDomain(domain) || !cluster) return null;
  return <Seal domain={domain} size={18} color={pigmentVar(cluster)} label={false} />;
}

/**
 * 三向出口（T-DESIGN-06f）：向前（阅读顺序的下一篇）、向上（以本篇为前置的更高一级）、
 * 向旁（跨域连接里最先列出的别的学科）。下面一行放上一篇与「在图谱中定位」。
 * 三个方向都缺时退化为只有这一行。
 */
export function ArticleExits({
  url,
  content,
  next,
  prev,
  nextLabel = "下一篇",
  prevLabel = "上一篇",
}: {
  url: string;
  content: string;
  next?: { href: string; title: string } | null;
  prev?: { href: string; title: string } | null;
  nextLabel?: string;
  prevLabel?: string;
}) {
  const chapters = readingPathChaptersFor(url);
  // 向前 follows the reading route first: it is the sequence an editor chose.
  const route = chapters.find((chapter) => chapter.step < chapter.path.steps.length);
  const routeNext = route ? route.path.steps[route.step] : undefined;
  const forward =
    route && routeNext
      ? {
          exit: {
            href: `${routeNext.href}?path=${route.path.slug}&step=${route.step + 1}`,
            title: routeNext.title,
            domain: routeNext.href.split("/")[1],
          },
          note: `阅读路线 · ${route.path.title} ${route.step + 1}/${route.path.steps.length}`,
        }
      : next
        ? { exit: { ...next, domain: url.split("/")[1] }, note: nextLabel }
        : null;
  const up = upwardExit(url);
  const side = sidewaysExit(content, url);
  const levelName = (level?: number) =>
    KNOWLEDGE_LEVELS.find((item) => item.id === level)?.label ?? "";
  const summitPlace = summitLocateForUrl(url);
  // Both graph views use the same article-node snapshot.
  const graphExit = summitPlace
    ? {
        href: `/knowledge-graph?at=${encodeURIComponent(url)}&source=article-exit`,
        label: "在知识图谱中定位",
      }
    : { href: "/knowledge-graph", label: "浏览知识图谱" };
  const directions: Direction[] = [
    forward && { key: "forward", word: "向前", note: forward.note, exit: forward.exit },
    up && { key: "up", word: "向上", note: `L${up.level} ${levelName(up.level)}`, exit: up },
    side && {
      key: "side",
      word: "向旁",
      note: side.domain && isSealDomain(side.domain) ? DOMAIN_SEALS[side.domain].name : "跨学科",
      exit: side,
    },
  ].filter((item): item is Direction => Boolean(item));

  return (
    <nav
      aria-label="读完之后"
      className="article-exits print-hidden border-border-faint mt-16 border-t pt-8"
    >
      {directions.length > 0 && (
        <ul className="m-0 grid list-none gap-3 p-0 md:auto-cols-fr md:grid-flow-col">
          {directions.map((direction) => (
            <li key={direction.key}>
              <Link
                href={direction.exit.href}
                className="border-border-subtle flex h-full flex-col gap-[0.35rem] rounded-sm border px-5 pt-4 pb-[1.1rem] transition-colors duration-(--duration-fast) ease-(--ease-paper) hover:border-[var(--brass)] focus-visible:border-[var(--brass)]"
                data-direction={direction.key}
              >
                <span className="font-display text-sm font-semibold text-[var(--brass-ink)]">
                  {direction.word}
                </span>
                <span className="text-fg-muted flex items-center gap-[0.4rem] text-xs">
                  <DomainMark domain={direction.exit.domain} />
                  {direction.note}
                </span>
                <span className="font-display text-fg-primary text-[1.0625rem] leading-[1.45]">
                  {direction.exit.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {chapters.length > 0 && (
        <nav
          aria-label="本文所在路线"
          data-script-only
          className="text-fg-muted mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-[0.8125rem]"
        >
          <span>这篇也在阅读路线里</span>
          {chapters.map((chapter) => (
            <ReadingPathJoinLink
              key={chapter.path.slug}
              pathname={url}
              slug={chapter.path.slug}
              step={chapter.step}
              className={minorLink}
            >
              {chapter.path.title} {chapter.step}/{chapter.path.steps.length}
            </ReadingPathJoinLink>
          ))}
        </nav>
      )}
      <ReadingPathNoScriptNav chapters={chapters} />
      <div className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-3 text-[0.8125rem]">
        {prev && (
          <Link href={prev.href} className={minorLink}>
            {prevLabel}：{prev.title}
          </Link>
        )}
        <span className="ml-auto inline-flex flex-wrap gap-x-5 gap-y-3">
          {summitPlace && (
            <Link
              href={summitNodeHref(summitPlace.domain, summitPlace.nodeId)}
              className={`${minorLink} inline-flex items-center gap-[0.4rem]`}
            >
              <Glyph name="graph" size={16} />
              在格致山中查看
            </Link>
          )}
          <Link
            href={graphExit.href}
            className={`${minorLink} inline-flex items-center gap-[0.4rem]`}
          >
            <Glyph name="graph" size={16} />
            {graphExit.label}
          </Link>
        </span>
      </div>
    </nav>
  );
}
