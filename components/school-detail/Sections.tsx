import Link from "next/link";
import { getAllSchools } from "@/lib/schools";

const HEADING_CLASS = "text-fg-primary mb-4 text-lg font-semibold";

export function KeyFiguresSection({ figures }: { figures: string[] }) {
  return (
    <section className="border-border-faint mt-12 border-t pt-8">
      <h2 className={HEADING_CLASS}>核心人物</h2>
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3">
        {figures.map((name) => (
          <li key={name} className="border-border-faint text-fg-primary border px-4 py-3 text-sm">
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RelatedSchoolsSection({ currentSlug, era }: { currentSlug: string; era: string }) {
  const related = getAllSchools()
    .filter((school) => school.era === era && school.slug !== currentSlug)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className={HEADING_CLASS}>同时代流派</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {related.map((school) => (
          <Link
            key={school.slug}
            href={`/philosophy/schools/${school.slug}`}
            className="border-border-faint hover:border-brass border px-4 py-3 transition-colors"
          >
            <span className="text-fg-primary block text-sm font-medium">{school.title}</span>
            <span className="text-fg-muted mt-0.5 block text-xs">
              {school.period ?? school.era}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
