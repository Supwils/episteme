import Link from "next/link";
import type { ReactNode } from "react";

/** A link from a catalogue header to a related tool or view. */
export function CatalogAction({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="border-border-strong text-fg-primary hover:border-brass inline-flex min-h-11 items-center gap-2 border px-4 text-sm transition-colors"
    >
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
