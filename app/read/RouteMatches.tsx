import Link from "next/link";
import { READING_GUIDES } from "@/lib/reading-guides";
import { READING_PATHS } from "@/lib/reading-paths";

function normalize(value: string) {
  return value.normalize("NFKC").toLowerCase();
}

function matches(query: string) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const includes = (text: string) => {
    const normalized = normalize(text);
    return terms.every((term) => normalized.includes(term));
  };
  return READING_PATHS.flatMap((path) => {
    const guide = READING_GUIDES[path.slug];
    const routeText = [path.domainLabel, path.title, path.subtitle, guide?.question].join(" ");
    const chapters = path.steps.flatMap((step, i) => {
      const prompt = guide?.entries.find((entry) => entry.chapter === step.href)?.question;
      const chapterText = [step.title, prompt].join(" ");
      const chapterTerms = normalize(chapterText);
      if (
        !terms.some((term) => chapterTerms.includes(term)) ||
        !includes(routeText + " " + chapterText)
      )
        return [];
      return [
        {
          title: step.title,
          number: i + 1,
          href: `${step.href}?path=${path.slug}&step=${i + 1}`,
          prompt,
        },
      ];
    });
    return includes(routeText) || chapters.length ? [{ path, chapters }] : [];
  });
}

export default function RouteMatches({ query }: { query: string }) {
  const results = matches(query);
  return (
    <section aria-label="路线查找结果">
      <p role="status" className="text-fg-secondary text-sm">
        {results.length
          ? `找到 ${results.length} 条阅读路线`
          : `没有找到与「${query}」匹配的路线或章节。`}
      </p>
      {results.map(({ path, chapters }) => (
        <section key={path.slug} className="border-border-subtle border-b py-4">
          <p className="text-fg-muted text-xs">
            {path.domainLabel} · {path.steps.length} 章
          </p>
          <h2 className="font-display text-fg-primary text-xl font-semibold">
            <Link
              href={`/read/${path.slug}`}
              className="inline-flex min-h-11 items-center hover:underline"
            >
              {path.title}
            </Link>
          </h2>
          {chapters.length ? (
            <ul>
              {chapters.map((chapter) => (
                <li key={chapter.href}>
                  <Link
                    href={chapter.href}
                    prefetch={false}
                    className="text-brass-ink inline-flex min-h-11 flex-col justify-center py-1"
                  >
                    <span>
                      第 {chapter.number} 章 · {chapter.title}
                    </span>
                    {chapter.prompt && (
                      <span className="text-fg-secondary text-sm">{chapter.prompt}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-fg-secondary text-sm">
              {READING_GUIDES[path.slug]?.question ?? path.subtitle}
            </p>
          )}
        </section>
      ))}
      <Link
        href={`/search?q=${encodeURIComponent(query)}`}
        className="text-brass-ink mt-3 inline-flex min-h-11 items-center text-sm underline"
      >
        在全站搜索「{query}」
      </Link>
    </section>
  );
}
