import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { SKIP_FILES } from "../knowledge-base";
import { isSafeContentSegment } from "../content-paths";
import { LIFE_SCIENCE_EVENT_ARTICLES } from "./article-route-aliases";

export interface ArticleSource {
  domain: string;
  /** Collection key for validation/taxonomy; url is authoritative for route aliases. */
  section: string;
  slug: string;
  url: string;
  file: string;
  keys: string[];
}

const isDirectory = (file: string) => existsSync(file) && statSync(file).isDirectory();

function markdownFiles(directory: string, prefix = ""): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) return markdownFiles(join(directory, entry.name), relative);
    return /\.mdx?$/.test(entry.name) && !entry.name.endsWith(".narration.md") ? [relative] : [];
  });
}

function flatSources(root: string, domain: string, section: string): ArticleSource[] {
  if (!existsSync(join(root, "app", domain, section, "[slug]", "page.tsx"))) return [];
  const directory = join(root, "content", domain, section);
  return readdirSync(directory).flatMap((file) => {
    if (file.endsWith(".narration.md")) return [];
    // The shared singular frontier detail route only loads .md files.
    if (section === "frontier" && !file.endsWith(".md")) return [];
    const match = file.match(/^(.+)\.(mdx|md)$/);
    if (!match || !statSync(join(directory, file)).isFile()) return [];
    const slug = match[1]!;
    if (!isSafeContentSegment(slug) || slug.endsWith(".narration")) return [];
    return [
      {
        domain,
        section,
        slug,
        url: `/${domain}/${section}/${slug}`,
        file: join(directory, file),
        keys: [slug],
      },
    ];
  });
}

function aliasedSources(root: string, domain: string, section: string): ArticleSource[] {
  if (domain !== "life-science" || section !== "events") return [];
  if (!existsSync(join(root, "app", domain, "timeline", "[slug]", "page.tsx"))) return [];
  return Object.entries(LIFE_SCIENCE_EVENT_ARTICLES).map(([timelineId, slug]) => ({
    domain,
    section: "events",
    slug,
    url: `/${domain}/timeline/${timelineId}`,
    file: join(root, "content", domain, section, `${slug}.mdx`),
    keys: [slug],
  }));
}

function knowledgeBaseSources(root: string, domain: string): ArticleSource[] {
  const directory = join(root, "content", domain, "knowledge-base");
  const section = ["knowledge", "knowledge-base"].find((route) =>
    existsSync(join(root, "app", domain, route, "[slug]", "page.tsx"))
  );
  if (!section) return [];
  return markdownFiles(directory).flatMap((relative) => {
    const basename = relative.split("/").at(-1)!;
    if (domain === "human-history" && SKIP_FILES.has(basename)) return [];
    const bare = basename.replace(/\.mdx?$/, "");
    const slug = relative.replace(/\.mdx?$/, "").replace(/\//g, "--");
    return [
      {
        domain,
        section,
        slug,
        url: `/${domain}/${section}/${slug}`,
        file: join(directory, relative),
        keys: bare === slug ? [slug] : [slug, bare],
      },
    ];
  });
}

/** Shared, parse-free inventory: invalid YAML must remain visible to the audit. */
export function collectArticleSources(root = process.cwd()): ArticleSource[] {
  const content = join(root, "content");
  const flat: ArticleSource[] = [];
  const knowledgeBases: ArticleSource[] = [];
  for (const domain of readdirSync(content)) {
    const directory = join(content, domain);
    if (!isDirectory(directory)) continue;
    for (const section of readdirSync(directory)) {
      if (section === "practice") continue;
      if (!isDirectory(join(directory, section))) continue;
      if (section === "knowledge-base") knowledgeBases.push(...knowledgeBaseSources(root, domain));
      else
        flat.push(...flatSources(root, domain, section), ...aliasedSources(root, domain, section));
    }
  }
  // Preserve the index's stable ordering, including the flat-before-KB boundary.
  return [...flat, ...knowledgeBases];
}
