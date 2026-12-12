"use client";

import type { ReactNode } from "react";
import { isPlainSearchLinkClick as isPlainLinkClick } from "../search/link-click";

export function ReadingPathJoinLink({
  pathname,
  slug,
  step,
  className,
  children,
}: {
  pathname: string;
  slug: string;
  step: number;
  className: string;
  children: ReactNode;
}) {
  // The table of contents can change the fragment with pushState between renders.
  function refreshHref(anchor: HTMLAnchorElement | null) {
    if (!anchor) return;
    const url = new URL(window.location.href);
    url.searchParams.set("path", slug);
    url.searchParams.set("step", String(step));
    anchor.href = url.href;
  }

  return (
    <a
      href={`${pathname}?path=${slug}&step=${step}`}
      ref={refreshHref}
      className={className}
      onPointerDown={(event) => refreshHref(event.currentTarget)}
      onContextMenu={(event) => refreshHref(event.currentTarget)}
      onClick={(event) => {
        refreshHref(event.currentTarget);
        if (!isPlainLinkClick(event)) return;
        event.preventDefault();
        if (event.currentTarget.href !== window.location.href) {
          window.history.pushState(null, "", event.currentTarget.href);
        }
      }}
    >
      {children}
    </a>
  );
}
