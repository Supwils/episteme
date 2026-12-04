"use client";

import Link from "next/link";
import { useRef } from "react";
import type { SpeciesCatalogEntry } from "@/lib/species-catalog";
import { COMPARISON_LIMIT } from "./catalog-view";

const SCENARIOS = [
  {
    title: "羽毛与飞行",
    slugs: ["sinosauropteryx", "microraptor", "confuciusornis"],
    question: "从体表细丝、后肢长羽到翼膜轮廓，每种标本为复原运动提供了什么证据？",
    href: "/read/feathers-and-flight",
  },
  {
    title: "早期化石证据",
    slugs: ["grypania", "bangiomorpha", "haikouichthys"],
    question: "外部轮廓、细胞排列和器官印迹，分别让我们辨认到哪一层结构？",
    href: "/read/early-life-fossil-evidence",
  },
] as const;

const ROWS = [
  {
    title: "记录年代",
    value: (entry: SpeciesCatalogEntry) => [entry.era, entry.period].filter(Boolean).join(" · "),
  },
  { title: "图鉴分类", value: (entry: SpeciesCatalogEntry) => entry.category },
  {
    title: "存续情况",
    value: (entry: SpeciesCatalogEntry) =>
      entry.extinct === undefined ? undefined : entry.extinct ? "已灭绝" : "现存",
  },
  { title: "记录看点", value: (entry: SpeciesCatalogEntry) => entry.summary },
] as const;

const BUTTON =
  "border-border-faint bg-bg-near text-fg-secondary hover:text-fg-primary focus-visible:outline-accent-green min-h-11 border px-3 text-xs focus-visible:outline-2";

export default function SpeciesComparison({
  entries,
  selection,
  onChange,
}: {
  entries: ReadonlyMap<string, SpeciesCatalogEntry>;
  selection: readonly string[];
  onChange: (slugs: string[]) => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const records = selection.flatMap((slug) => {
    const entry = entries.get(slug);
    return entry ? [entry] : [];
  });
  const scenarios = SCENARIOS.filter(({ slugs }) => slugs.every((slug) => entries.has(slug)));
  const active = scenarios.find(
    ({ slugs }) =>
      slugs.length === selection.length && slugs.every((slug) => selection.includes(slug))
  );

  function removeRecord(slugs: string[]) {
    onChange(slugs);
    heading.current?.focus();
  }

  return (
    <section
      id="species-comparison"
      aria-labelledby="species-comparison-title"
      className="border-border-faint bg-bg-near mb-7 min-w-0 scroll-mt-36 border p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="species-comparison-title"
          ref={heading}
          tabIndex={-1}
          className="font-display text-fg-primary focus-visible:outline-accent-green text-xl font-semibold focus-visible:outline-2"
        >
          对照图鉴记录
        </h2>
        {records.length ? (
          <button type="button" className={BUTTON} onClick={() => removeRecord([])}>
            清空对照
          </button>
        ) : null}
      </div>
      <p className="text-fg-secondary mt-1 text-sm leading-relaxed">
        {records.length === COMPARISON_LIMIT
          ? "已选 3 条记录。移出一条后可以继续添加。"
          : `已选 ${records.length} 条记录。可从下方结果添加，最多 ${COMPARISON_LIMIT} 条。`}
      </p>
      {scenarios.length ? (
        <div role="group" aria-label="预设对照" className="mt-3 flex flex-wrap gap-2">
          {scenarios.map((scenario) => (
            <button
              key={scenario.href}
              type="button"
              aria-pressed={active === scenario}
              className={
                BUTTON + (active === scenario ? " border-accent-green/60 text-fg-primary" : "")
              }
              onClick={() => onChange([...scenario.slugs])}
            >
              对照 {scenario.title}
            </button>
          ))}
        </div>
      ) : null}
      {active ? (
        <p className="text-fg-secondary mt-3 text-sm leading-relaxed">
          {active.question}{" "}
          <Link
            className="text-accent-green focus-visible:outline-accent-green underline underline-offset-4 focus-visible:outline-2"
            href={active.href}
          >
            阅读{active.title}路线
          </Link>
        </p>
      ) : null}
      {records.length === COMPARISON_LIMIT ? (
        <p className="text-fg-muted mt-3 text-xs sm:hidden">左右滑动可查看其余记录。</p>
      ) : null}
      {records.length ? (
        <div
          aria-label="对照表，可横向滚动"
          role="region"
          tabIndex={0}
          className="border-border-faint focus-visible:outline-accent-green mt-4 max-w-full overflow-x-auto overscroll-x-contain border focus-visible:outline-2"
        >
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">图鉴记录对照</caption>
            <thead>
              <tr className="bg-bg-elevated">
                <th
                  scope="col"
                  className="text-fg-secondary bg-bg-elevated sticky left-0 min-w-18 px-2 py-2.5 sm:min-w-24 sm:px-3"
                >
                  项目
                </th>
                {records.map((entry) => (
                  <th
                    key={entry.slug}
                    scope="col"
                    aria-labelledby={`comparison-${entry.slug}-name`}
                    className="min-w-30 px-2 py-3 align-top sm:min-w-40 sm:px-3"
                  >
                    <Link
                      id={`comparison-${entry.slug}-name`}
                      href={`/life-science/species/${entry.slug}`}
                      className="text-accent-green focus-visible:outline-accent-green underline underline-offset-4 focus-visible:outline-2"
                    >
                      {entry.title}
                    </Link>
                    {entry.latinName || entry.titleEn ? (
                      <span className="text-fg-secondary mt-1 block text-xs font-normal italic">
                        {entry.latinName || entry.titleEn}
                      </span>
                    ) : null}
                    <button
                      type="button"
                      aria-label={`移出对照 ${entry.title}`}
                      className="text-fg-secondary hover:text-fg-primary focus-visible:outline-accent-green mt-1 min-h-11 text-xs font-normal underline underline-offset-4 focus-visible:outline-2"
                      onClick={() => removeRecord(selection.filter((slug) => slug !== entry.slug))}
                    >
                      移出对照
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(({ title, value }) => (
                <tr key={title} className="border-border-faint border-t align-top">
                  <th
                    scope="row"
                    className="text-fg-primary bg-bg-elevated sticky left-0 px-2 py-2.5 font-medium sm:px-3"
                  >
                    {title}
                  </th>
                  {records.map((entry) => (
                    <td
                      key={entry.slug}
                      className="text-fg-secondary px-2 py-2.5 leading-relaxed sm:px-3"
                    >
                      {value(entry) || "未标注"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}
