/**
 * Emits generated/section-leads.json: for each long section, the article a list page
 * opens with and three to read next. Ranked by how much the rest of the site relies on
 * an article, because the site records no visits. Runs inside `pnpm gen-all` after
 * `gen-links`, whose backlink index it reads.
 */
import { writeFileSync } from "node:fs";
import { BACKLINKS_INDEX } from "../lib/backlinks-index.ts";
import { READING_PATHS } from "../lib/reading-paths-data.ts";
import { collectArticles } from "../lib/search/articles.ts";
import type { SectionLead, SectionPicture } from "../lib/section-leads.ts";

/** A shorter list is already readable at a glance. */
const MIN_ARTICLES = 9;
const NEXT = 3;
/** Below this the ranking says little, and the page opens with the plain list. */
const MIN_REFS = 5;
/** An illustrated article may open the section if it comes this close to the first. */
const PICTURE_SHARE = 0.5;
/** Generated scenes decorate; only drawings and sources tell a reader what is inside. */
const DECORATIVE = /^(?:story|subject)-/;

const onPath = new Map<string, number>();
for (const { steps } of READING_PATHS) {
  for (const { href } of steps) onPath.set(href, (onPath.get(href) ?? 0) + 1);
}

function firstPicture(body: string): SectionPicture | undefined {
  const figure = body.match(/^```figure\n([a-z0-9-]+)$/m);
  if (figure) return { kind: "figure", id: figure[1]! };
  const image = body.match(/!\[([^\]]*)\]\(\/images\/([\w-]+)\)/);
  return image && !DECORATIVE.test(image[2]!)
    ? { kind: "image", id: image[2]!, alt: image[1]! }
    : undefined;
}

const sections = new Map<string, { slug: string; refs: number; score: number; body: string }[]>();
for (const { url, body } of collectArticles()) {
  const [, domain, section, slug] = url.split("/");
  if (!slug) continue;
  const sources = BACKLINKS_INDEX[url] ?? [];
  const subjects = new Set(sources.map((source) => source.url.split("/")[1])).size;
  const key = `${domain}/${section}`;
  const list = sections.get(key) ?? [];
  list.push({
    slug: decodeURIComponent(slug),
    refs: sources.length,
    score: sources.length + 2 * subjects + 10 * (onPath.get(url) ?? 0),
    body,
  });
  sections.set(key, list);
}

const leads: Record<string, SectionLead> = {};
for (const key of [...sections.keys()].sort()) {
  const ranked = sections.get(key)!.sort((a, b) => b.score - a.score || (a.slug < b.slug ? -1 : 1));
  const top = ranked[0]!;
  if (ranked.length < MIN_ARTICLES || top.refs < MIN_REFS) continue;
  const lead =
    ranked.find(({ body, score }) => score >= top.score * PICTURE_SHARE && firstPicture(body)) ??
    top;
  const picture = firstPicture(lead.body);
  leads[key] = {
    slug: lead.slug,
    refs: lead.refs,
    ...(picture && { picture }),
    next: ranked
      .filter((article) => article !== lead && article.refs > 0)
      .slice(0, NEXT)
      .sort((a, b) => b.refs - a.refs)
      .map(({ slug, refs }) => ({ slug, refs })),
  };
}

writeFileSync("generated/section-leads.json", `${JSON.stringify(leads)}\n`);
const illustrated = Object.values(leads).filter(({ picture }) => picture).length;
console.log(`section leads: ${Object.keys(leads).length} sections, ${illustrated} illustrated`);
