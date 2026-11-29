import { permanentRedirect } from "next/navigation";
import { decodeSlug } from "./content-utils";
import { mergedArticleTarget } from "./merged-article-paths";

export { MERGED_ARTICLES } from "./merged-article-paths";

/** Redirects to the surviving article when `slug` under `section` was merged away. */
export function redirectIfMerged(section: string, slug: string): void {
  const target = mergedArticleTarget(`${section}/${decodeSlug(slug)}`);
  if (target) permanentRedirect(encodeURI(target));
}
