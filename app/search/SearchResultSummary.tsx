"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function SearchResultSummary({
  children,
  query,
  domain,
  page,
}: {
  children: ReactNode;
  query: string;
  domain?: string;
  page: number;
}) {
  const summary = useRef<HTMLParagraphElement>(null);
  const previous = useRef({ query, domain, page });

  useEffect(() => {
    const last = previous.current;
    previous.current = { query, domain, page };
    if (last.query !== query || last.domain !== domain || last.page === page) return;

    // A numbered link is replaced by the current-page marker after navigation.
    const active = document.activeElement;
    if (active === document.body || !active?.isConnected) {
      summary.current?.focus({ preventScroll: true });
    }
  }, [query, domain, page]);

  return (
    <p ref={summary} tabIndex={-1} className="text-fg-muted mt-8" data-testid="search-summary">
      {children}
    </p>
  );
}
