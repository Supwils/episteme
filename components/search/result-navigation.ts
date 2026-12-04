import { isSafeInternalPath } from "@/lib/urls";
import type { SearchResult } from "./types";

export function searchResultHref({ url, snippet, passageHash }: SearchResult): string {
  if (!snippet || typeof passageHash !== "string" || passageHash.length < 2) return url;
  if (!passageHash.startsWith("#") || /[\uD800-\uDFFF]/u.test(passageHash)) return url;
  try {
    // App Router decodes element anchors before locating them.
    decodeURIComponent(passageHash);
  } catch {
    return url;
  }
  const href = url.split("#", 1)[0] + passageHash;
  return isSafeInternalPath(href) ? href : url;
}

export function hasTextFragment(href: string): boolean {
  const hash = href.indexOf("#");
  return hash >= 0 && href.indexOf(":~:text=", hash + 1) >= 0;
}

export function navigateToTextFragment(href: string): void {
  const current = window.location;
  const target = new URL(href, current.href);
  const sameDocument =
    target.origin === current.origin &&
    target.pathname === current.pathname &&
    target.search === current.search;
  const history = window.history;
  const state = sameDocument ? history.state : null;
  current.assign(href);
  // A native same-document fragment creates an entry without App Router state.
  // Use the original target, since Location can hide the text directive.
  if (state !== null && history.state === null) history.replaceState(state, "", target.href);
}
