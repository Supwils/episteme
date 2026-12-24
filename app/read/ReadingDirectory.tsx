import Link from "next/link";
import { RouteFinder } from "./RouteFinder";
import RouteMatches from "./RouteMatches";
import {
  PAGE_FRAME_CLASS,
  PAGE_LEDE_CLASS,
  PAGE_TITLE_CLASS,
} from "@/components/chrome/page-frame";
import { pigmentVar } from "@/lib/design/palette";
import { DOMAIN_CLUSTERS } from "@/lib/domain-clusters";
import { getDomainIdentity } from "@/lib/domain-identity";
import { READING_GUIDES } from "@/lib/reading-guides";
import { READING_PATHS, totalReadingSteps, type ReadingPath } from "@/lib/reading-paths";

const clusters = DOMAIN_CLUSTERS.map((cluster) => ({
  ...cluster,
  paths: READING_PATHS.filter((path) => getDomainIdentity(path.domain)?.cluster === cluster.id),
})).filter((cluster) => cluster.paths.length > 0);

function RouteCard({ path }: { path: ReadingPath }) {
  const first = path.steps[0]!;
  return (
    <div className="border-border-subtle bg-bg-elevated flex flex-col gap-3 border p-5">
      <p className="text-fg-muted text-xs">
        {path.domainLabel} · {path.steps.length} 章
      </p>
      <h3 className="font-display text-fg-primary text-xl font-semibold">
        <Link className="hover:underline" href={`/read/${path.slug}`}>
          {path.title}
        </Link>
      </h3>
      <p className="text-fg-secondary grow text-sm">
        {READING_GUIDES[path.slug]?.question ?? path.subtitle}
      </p>
      <div className="border-border-faint flex flex-wrap items-center justify-between gap-x-4 border-t pt-1">
        <Link
          href={`${first.href}?path=${path.slug}&step=1`}
          className="text-brass-ink inline-flex min-h-11 items-center gap-2 text-sm underline-offset-4 hover:underline"
        >
          <span className="text-fg-muted shrink-0 text-xs">首章</span>
          {first.title}
        </Link>
        <Link
          href={`/read/${path.slug}`}
          aria-label={`查看《${path.title}》目录`}
          className="text-fg-secondary inline-flex min-h-11 items-center text-sm hover:underline"
        >
          查看目录 →
        </Link>
      </div>
    </div>
  );
}

export function ReadingDirectory({ initialQuery = "" }: { initialQuery?: string }) {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <header className="mb-7">
        <h1 className={PAGE_TITLE_CLASS}>阅读路线</h1>
        <p className={PAGE_LEDE_CLASS}>
          像读一本书：选一个学科，从第一章开始，顺着「下一篇」读完一个主题。现有{" "}
          {READING_PATHS.length} 条路线，共 {totalReadingSteps()} 章。
        </p>
      </header>
      <RouteFinder
        initialQuery={initialQuery}
        initialResults={initialQuery ? <RouteMatches query={initialQuery} /> : null}
      >
        <nav
          aria-label="按学科查找阅读路线"
          className="mb-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {clusters.map(({ id, label, paths }) => (
            <a
              key={id}
              href={`#routes-${id}`}
              className="border-border-subtle hover:border-brass border p-3 transition-colors"
            >
              <span
                className="block text-sm font-semibold"
                style={{ color: pigmentVar(id, "ink") }}
              >
                {label}
              </span>
              <span className="text-fg-muted mt-1 block text-xs leading-relaxed">
                {[...new Set(paths.map((path) => path.domainLabel))].join("、")}
              </span>
            </a>
          ))}
        </nav>
        <div className="space-y-10">
          {clusters.map(({ id, label, paths }) => (
            <section key={id} aria-labelledby={`routes-${id}`}>
              <h2
                id={`routes-${id}`}
                tabIndex={-1}
                className="font-display text-fg-primary mb-4 scroll-mt-20 text-2xl font-semibold"
              >
                {label}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {paths.map((path) => (
                  <RouteCard key={path.slug} path={path} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </RouteFinder>
      <Link
        href="/random"
        className="text-fg-secondary mt-8 inline-flex min-h-11 items-center text-sm underline"
      >
        随机一篇文章
      </Link>
    </div>
  );
}
