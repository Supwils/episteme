import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import {
  PAGE_FRAME_CLASS,
  PAGE_LEDE_CLASS,
  PAGE_TITLE_CLASS,
} from "@/components/chrome/page-frame";
import { ChapterQuestions, RouteContinuation } from "../ReadingGuide";
import { notFound } from "next/navigation";
import { READING_PATHS, getReadingPath } from "@/lib/reading-paths";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return READING_PATHS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const path = getReadingPath(slug);
  if (!path) return withCanonicalPath(`/read/${slug}`, { title: "阅读路线 — Episteme · 格致" });
  return withCanonicalPath(`/read/${slug}`, {
    title: `${path.title} — 阅读路线`,
    description: path.subtitle,
    openGraph: { title: `${path.title} — 阅读路线`, description: path.subtitle, type: "article" },
  });
}

export default async function ReadingPathPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const path = getReadingPath(slug);
  if (!path) notFound();

  const first = path.steps[0]!;

  return (
    <div className={PAGE_FRAME_CLASS}>
      <Breadcrumb items={[{ label: "阅读路线", href: "/read" }, { label: path.title }]} />
      <div className="grid gap-x-16 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,28rem)_minmax(0,1fr)]">
        <header className="border-border-subtle max-lg:border-b max-lg:pb-8 lg:sticky lg:top-24 lg:self-start">
          <h1 className={PAGE_TITLE_CLASS}>{path.title}</h1>
          <p className="text-fg-secondary mt-3 text-lg">{path.subtitle}</p>
          <p className="text-fg-muted mt-1 text-sm">
            {path.domainLabel} · {path.steps.length} 章
          </p>
          <p className={PAGE_LEDE_CLASS}>{path.description}</p>
          <div className="mt-5">
            <CatalogAction href={`${first.href}?path=${path.slug}&step=1`}>
              从第 1 章开始
            </CatalogAction>
          </div>
        </header>

        <div className="min-w-0">
          <ChapterQuestions path={path} />
          <h2 className="font-display text-fg-primary mt-8 text-lg font-semibold">章节目录</h2>
          <ol
            role="list"
            aria-label="章节目录"
            className="relative mt-2 before:pointer-events-none before:absolute before:inset-y-4 before:left-[1.35rem] before:w-px before:bg-[var(--chapter-line)]"
            style={{ "--chapter-line": `${path.accent}35` } as React.CSSProperties}
          >
            {path.steps.map((s, i) => (
              <li
                key={s.href}
                id={`chapter-${i + 1}`}
                tabIndex={-1}
                className="target:bg-bg-elevated target:outline-brass relative scroll-mt-20 target:outline"
              >
                <Link
                  href={`${s.href}?path=${path.slug}&step=${i + 1}`}
                  className="group hover:bg-bg-elevated flex items-start gap-4 px-3 py-4 transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="text-fg-primary relative z-1 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border bg-[var(--color-bg-base)] text-xs font-medium tabular-nums"
                    style={{ borderColor: path.accent }}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="sr-only">第 {i + 1} 章：</span>
                    <span className="text-fg-primary block text-base leading-8 font-medium underline-offset-4 group-hover:underline">
                      {s.title}
                    </span>
                    {s.blurb && (
                      <span className="text-fg-secondary block text-sm leading-relaxed">
                        {s.blurb}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <RouteContinuation path={path} />
        </div>
      </div>
    </div>
  );
}
