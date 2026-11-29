function articlePathname(href: string): string {
  return href.split(/[?#]/)[0]?.replace(/\/+$/, "") || "/";
}

/** Decode a catalog path while keeping its escaped separators intact. */
export function normalizeArticleHref(href: string): string {
  const path = articlePathname(href);
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
}

/** The route catalogs contain decoded knowledge paths and encoded history paths. */
export function articleHrefVariants(href: string): string[] {
  const path = articlePathname(href);
  const encoded = path
    .split("/")
    .map((segment) => {
      try {
        return encodeURIComponent(decodeURIComponent(segment));
      } catch {
        return segment;
      }
    })
    .join("/");
  return [path, normalizeArticleHref(path), encoded];
}
