import Link from "next/link";
import type { ReactNode } from "react";

/** The card every article sidebar uses under the table of contents. */
export function SidebarCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-border-faint mt-4 border p-4">
      <h3 className="text-fg-muted mb-3 text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}

/** Rows without a value are left out. */
export function SidebarFacts({ rows }: { rows: readonly { label: string; value: ReactNode }[] }) {
  return (
    <dl className="m-0 space-y-3 text-sm">
      {rows.map((row) =>
        row.value ? (
          <div key={row.label}>
            <dt className="text-fg-muted text-xs">{row.label}</dt>
            <dd className="text-fg-primary m-0 mt-0.5">{row.value}</dd>
          </div>
        ) : null
      )}
    </dl>
  );
}

export function SidebarLinks({
  links,
  current,
}: {
  links: readonly { href: string; title: string; note?: string }[];
  /** Address of the page being read, for lists that include it. */
  current?: string;
}) {
  return (
    <ul className="m-0 list-none space-y-2.5 p-0 text-sm">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            aria-current={link.href === current ? "page" : undefined}
            className="text-fg-secondary hover:text-fg-primary aria-[current=page]:text-fg-primary underline-offset-4 transition-colors hover:underline aria-[current=page]:font-semibold"
          >
            {link.title}
          </Link>
          {link.note && <span className="text-fg-muted block text-xs">{link.note}</span>}
        </li>
      ))}
    </ul>
  );
}
