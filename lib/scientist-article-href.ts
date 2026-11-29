import { getScientistById } from "@/subjects/life-science/lib/scientists";

const SCIENTIST_ARTICLE_PREFIX = "/life-science/scientists/";

/** The graph also includes people whose names are not in the profile registry. */
export function availableScientistArticleHref(href: string | null | undefined): string | null {
  if (!href?.startsWith(SCIENTIST_ARTICLE_PREFIX)) return href || null;
  const id = href.slice(SCIENTIST_ARTICLE_PREFIX.length).split(/[?#]/, 1)[0]?.replace(/\/$/, "");
  if (!id) return href;
  try {
    return getScientistById(decodeURIComponent(id)) ? href : null;
  } catch {
    return null;
  }
}
