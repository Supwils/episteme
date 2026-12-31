import Link from "next/link";
import type { ReactNode } from "react";

type FooterLink = { href: string; label: string };

const LINK_CLASS = "text-fg-secondary hover:text-accent-gold text-sm transition-colors";

/** Shared pieces of the portal footer and the subject footer. No hooks: the
 *  portal footer is a client module, the subject footer renders on the server. */
export function FooterBrand({ mark, children }: { mark?: ReactNode; children: ReactNode }) {
  return (
    <div className="max-w-xs">
      <Link
        href="/"
        className="text-fg-primary hover:text-accent-gold mb-2 inline-flex min-h-11 items-center gap-2.5 transition-colors"
      >
        {mark}
        <span className="font-display text-lg font-semibold tracking-tight">Episteme · 格致</span>
      </Link>
      <p className="text-fg-muted m-0 text-sm leading-relaxed">{children}</p>
    </div>
  );
}

export function FooterLinks({ links }: { links: readonly FooterLink[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} prefetch={false} className={LINK_CLASS}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <nav aria-label={`页脚：${title}`} className={className}>
      <p className="text-fg-muted mb-3 text-sm font-semibold">{title}</p>
      {children}
    </nav>
  );
}

export function FooterBase() {
  return (
    <div className="border-border-faint text-fg-muted mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t pt-5 text-xs">
      {/* ISR HTML can be rendered in an earlier year than the reader's clock. */}
      <span suppressHydrationWarning>© {new Date().getFullYear()} Episteme · 格致</span>
      <a
        href="https://github.com/Supwils/episteme"
        target="_blank"
        rel="noopener noreferrer"
        className="text-fg-muted hover:text-accent-gold inline-flex min-h-11 items-center transition-colors"
      >
        GitHub
      </a>
    </div>
  );
}
