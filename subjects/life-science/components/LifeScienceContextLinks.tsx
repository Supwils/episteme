import Link from "next/link";
import type { LifeScienceContextLink } from "../lib/reading-context";

export function LifeScienceContextLinks({
  id,
  title,
  links,
}: {
  id: string;
  title: string;
  links: LifeScienceContextLink[];
}) {
  if (!links.length) return null;

  return (
    <section aria-labelledby={id} className="mb-10">
      <h2 id={id} className="font-display text-fg-primary mb-4 text-xl font-semibold">
        {title}
      </h2>
      <ul role="list" className="grid gap-2.5 sm:grid-cols-2">
        {links.map(({ href, title: label, note }, index) => (
          <li key={href}>
            <Link
              href={href}
              className="group border-border-faint bg-bg-near hover:bg-bg-elevated focus-visible:outline-accent-green block h-full border px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label={label}
              aria-describedby={`${id}-${index}-note`}
            >
              <span className="text-fg-primary group-hover:text-accent-green flex justify-between gap-2 text-sm font-medium">
                {label} <span aria-hidden="true">↗</span>
              </span>
              <span
                id={`${id}-${index}-note`}
                className="text-fg-secondary mt-1.5 block text-xs leading-relaxed"
              >
                {note}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
