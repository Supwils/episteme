import type { Metadata } from "next";
import Link from "next/link";
import {
  PAGE_FRAME_CLASS,
  PAGE_LEDE_CLASS,
  PAGE_TITLE_CLASS,
} from "@/components/chrome/page-frame";
import { SpriteSeal } from "@/components/design/SpriteSeal";
import { subjectAccent } from "@/lib/design/domain-accent";
import { isSealDomain } from "@/lib/design/seals";
import { withCanonicalPath } from "@/lib/article-canonical";
import {
  findLabs,
  LAB_CATALOG_DESCRIPTION,
  LAB_CATALOG_PATH,
  LAB_CATALOG_TITLE,
  LAB_GROUPS,
} from "@/lib/lab-catalog";

export const metadata: Metadata = withCanonicalPath(LAB_CATALOG_PATH, {
  title: `${LAB_CATALOG_TITLE} — Episteme · 格致`,
  description: LAB_CATALOG_DESCRIPTION,
});

type SearchParams = { q?: string | string[]; subject?: string | string[] };

export default async function LabsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { q, subject } = await searchParams;
  const query = (typeof q === "string" ? q : (q?.[0] ?? "")).slice(0, 100).trim();
  const activeSubject = LAB_GROUPS.find((domain) => domain.id === subject)?.id ?? "";
  const groups = findLabs(activeSubject, query);
  const count = groups.reduce((sum, group) => sum + group.labs.length, 0);
  const filtered = Boolean(activeSubject || query);

  return (
    <div className={PAGE_FRAME_CLASS}>
      <header className="mb-7">
        <h1 className={PAGE_TITLE_CLASS}>{LAB_CATALOG_TITLE}</h1>
        <p className={PAGE_LEDE_CLASS}>
          交换两个矩阵的顺序，改变降雨在一年里的分布，或调一调简支梁的荷载。按学科和关键词找一个实验，打开就能动手。
        </p>
      </header>
      <form
        key={JSON.stringify([activeSubject, query])}
        action={LAB_CATALOG_PATH}
        role="search"
        aria-label="查找互动实验"
        className="border-border-subtle bg-bg-panel grid gap-3 border p-4 sm:grid-cols-[minmax(0,1.5fr)_minmax(9rem,1fr)_auto] sm:items-end"
      >
        <label className="text-fg-secondary grid gap-1.5 text-sm">
          实验关键词
          <input
            name="q"
            type="search"
            defaultValue={query}
            maxLength={100}
            placeholder="例如 驻波、区间、缓存"
            className="border-border-subtle bg-bg-base text-fg-primary min-h-11 min-w-0 rounded border px-3 text-base"
          />
        </label>
        <label className="text-fg-secondary grid gap-1.5 text-sm">
          学科
          <select
            name="subject"
            defaultValue={activeSubject}
            className="border-border-subtle bg-bg-base text-fg-primary min-h-11 min-w-0 rounded border px-3 text-base"
          >
            <option value="">所有学科</option>
            {LAB_GROUPS.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="bg-fg-primary text-bg-base min-h-11 rounded px-5 text-sm font-semibold"
        >
          查找实验
        </button>
      </form>
      <div className="text-fg-secondary my-5 flex flex-wrap items-baseline justify-between gap-3 text-sm">
        <p>
          {count} 个实验{groups.length > 1 ? `，来自 ${groups.length} 个学科` : ""}
        </p>
        {filtered && (
          <Link
            href={LAB_CATALOG_PATH}
            className="text-fg-primary inline-flex min-h-11 items-center underline underline-offset-4"
          >
            清除筛选
          </Link>
        )}
      </div>
      {groups.length === 0 && (
        <p className="border-border-faint text-fg-secondary border p-5">
          暂无符合条件的实验。可以试试实验名、相关概念或其他学科。
        </p>
      )}
      <div className="space-y-8">
        {groups.map((group) => (
          <section key={group.id} aria-labelledby={`labs-${group.id}`}>
            <header className="border-border-subtle mb-3 flex items-center justify-between gap-3 border-b pb-2">
              <h2
                id={`labs-${group.id}`}
                className="font-display text-fg-primary flex items-center gap-3 text-xl font-semibold"
              >
                {isSealDomain(group.id) && (
                  <SpriteSeal domain={group.id} size={28} color={subjectAccent(group.id)} />
                )}
                {group.label}
              </h2>
              <Link
                href={`/${group.id}`}
                prefetch={false}
                className="text-fg-secondary inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline"
              >
                学科首页
              </Link>
            </header>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.labs.map((lab) => (
                <li
                  key={lab.href}
                  className="border-border-faint bg-bg-panel flex flex-col justify-between border p-4"
                >
                  <div>
                    <h3 className="text-fg-primary font-semibold">
                      <Link
                        href={lab.href}
                        prefetch={false}
                        className="underline-offset-4 hover:underline focus-visible:underline"
                      >
                        {lab.title}{" "}
                        <span aria-hidden="true" className="text-accent-gold">
                          →
                        </span>
                      </Link>
                    </h3>
                    <p className="text-fg-secondary mt-1.5 text-sm leading-relaxed">
                      {lab.description}
                    </p>
                  </div>
                  {lab.reading && (
                    <Link
                      href={lab.reading.href}
                      prefetch={false}
                      className="text-fg-muted mt-2 inline-flex min-h-11 items-center self-start text-sm underline-offset-4 hover:underline"
                    >
                      相关概念 · {lab.reading.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
