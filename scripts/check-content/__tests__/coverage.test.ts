import { mkdtempSync, mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { DOMAIN_IDENTITIES } from "../../../lib/domain-identity";
import { collectArticleSources } from "../../../lib/search/article-sources";
import { LIFE_SCIENCE_EVENT_ARTICLES } from "../../../lib/search/article-route-aliases";
import { CUISINE_ROOT } from "../../../lib/world-cuisine-identity";
import { getEventDetailForTimeline } from "../../../subjects/life-science/lib/event-detail";
import { getTimelineEventById } from "../../../subjects/life-science/lib/timeline-events";
import { readAuditInventory, contentPolicy } from "../inventory";
import { checkArticleMetadata } from "../frontmatter";
import { checkProse } from "../prose";

const fixtures: string[] = [];
const broken = "---\ntitle: Broken: YAML\n---\n# Visible heading\n";

function fixture(domain: string, section: string, extension: "md" | "mdx", raw: string) {
  const root = mkdtempSync(join(tmpdir(), "episteme-content-check-"));
  fixtures.push(root);
  const file = join(root, "content", domain, section, `example.${extension}`);
  const route = join(root, "app", domain, section, "[slug]", "page.tsx");
  for (const target of [file, route]) mkdirSync(dirname(target), { recursive: true });
  writeFileSync(file, raw);
  writeFileSync(route, "export default function Page() { return null; }");
  return { root, file };
}

afterEach(() => {
  for (const directory of fixtures.splice(0)) rmSync(directory, { recursive: true, force: true });
});

describe("public article audit coverage", () => {
  it.each([
    ["chemistry", "methods", "mdx"],
    ["chemistry", "frontier", "md"],
    ["cosmology", "knowledge-base", "md"],
    ["new-subject", "concepts", "md"],
  ] as const)("reports malformed YAML in %s/%s/*.%s", (domain, section, extension) => {
    const { root, file } = fixture(domain, section, extension, broken);
    const inventory = readAuditInventory(root);
    expect(inventory.total).toBe(1);
    expect(inventory.articles).toEqual([]);
    expect(inventory.failures).toEqual([
      {
        file,
        issues: [
          { type: "error", message: expect.stringContaining("Failed to parse frontmatter") },
        ],
      },
    ]);
  });

  it("defaults new public sections to a typed contract without adding a domain allowlist", () => {
    const { root } = fixture(
      "new-subject",
      "concepts",
      "md",
      "---\ntitle: 42\nstatus: published\nupdated: yesterday\n---\n# Heading\n"
    );
    const article = readAuditInventory(root).articles[0]!;
    expect(contentPolicy(article)).toBe("structured");
    const errors = checkArticleMetadata(article, new Set()).filter(
      (issue) => issue.type === "error"
    );
    expect(errors.some((issue) => issue.message.includes("title"))).toBe(true);
    expect(errors.some((issue) => issue.message.includes("updated"))).toBe(true);
  });

  it("exempts legacy publication fields without exempting the body", () => {
    const { root } = fixture("cosmology", "knowledge-base", "md", "# Legacy title\n\n正文。");
    const article = readAuditInventory(root).articles[0]!;
    expect(contentPolicy(article)).toBe("legacy");
    expect(checkArticleMetadata(article, new Set())).toEqual([]);
    expect(checkArticleMetadata({ ...article, body: "" }, new Set())).toContainEqual({
      type: "error",
      message: "Article body is empty",
    });
  });

  it("reports a misplaced metadata block even in a legacy knowledge article", () => {
    const { root, file } = fixture(
      "cosmology",
      "knowledge-base",
      "md",
      "\n---\ntitle: 宇宙暴胀\n---\n\n# 暴胀改变了哪些尺度\n"
    );
    expect(readAuditInventory(root).failures).toMatchObject([
      { file, issues: [{ type: "error", message: expect.stringContaining("first line") }] },
    ]);
  });

  it.each(["2008-financial-crisis", "中文条目"])(
    "audits routable %s slugs without silently dropping them",
    (slug) => {
      const { root, file } = fixture("chemistry", "methods", "mdx", broken);
      const renamed = join(dirname(file), `${slug}.mdx`);
      renameSync(file, renamed);
      expect(collectArticleSources(root)).toMatchObject([
        { slug, url: `/chemistry/methods/${slug}`, file: renamed },
      ]);
      expect(readAuditInventory(root).failures).toMatchObject([
        { file: renamed, issues: [{ type: "error" }] },
      ]);
    }
  );

  it("excludes narration but reports an unregistered section instead of hiding it", () => {
    const { root, file } = fixture("chemistry", "methods", "mdx", "# Article");
    writeFileSync(join(dirname(file), "example.narration.md"), broken);
    mkdirSync(join(root, "content", "chemistry", "notes"));
    const uncovered = join(root, "content", "chemistry", "notes", "private.md");
    writeFileSync(uncovered, broken);
    expect(collectArticleSources(root).map((source) => source.file)).toEqual([file]);
    expect(readAuditInventory(root).failures).toMatchObject([
      {
        file: uncovered,
        issues: [{ type: "error", message: expect.stringContaining("Uncovered prose file") }],
      },
    ]);
  });

  it("reports nested non-KB prose that a flat loader cannot reach", () => {
    const { root, file } = fixture("chemistry", "methods", "mdx", "# Article");
    const nested = join(dirname(file), "nested", "hidden.mdx");
    mkdirSync(dirname(nested));
    writeFileSync(nested, broken);
    expect(readAuditInventory(root).failures).toMatchObject([
      {
        file: nested,
        issues: [{ type: "error", message: expect.stringContaining("Uncovered prose file") }],
      },
    ]);
  });

  it("includes the existing life-science event bodies at their actual timeline routes", () => {
    const sources = collectArticleSources();
    for (const [timelineId, slug] of Object.entries(LIFE_SCIENCE_EVENT_ARTICLES)) {
      expect(getTimelineEventById(timelineId), timelineId).toBeTruthy();
      expect(getEventDetailForTimeline(timelineId)?.body, timelineId).toBeTruthy();
      expect(sources).toContainEqual({
        domain: "life-science",
        section: "events",
        slug,
        url: `/life-science/timeline/${timelineId}`,
        file: join(process.cwd(), "content/life-science/events", `${slug}.mdx`),
        keys: [slug],
      });
    }
    expect(
      sources.some((source) => source.url === "/economics/case-studies/2008-financial-crisis")
    ).toBe(true);
  });

  it("covers registered domains and atlas guides independently of the checker policies", () => {
    const sources = collectArticleSources();
    const domains = new Set(sources.map((source) => source.domain));
    expect([...domains].sort()).toEqual(
      [...DOMAIN_IDENTITIES.map((domain) => domain.id), CUISINE_ROOT.slice(1)].sort()
    );
    const { articles, failures, total } = readAuditInventory();
    expect(failures).toEqual([]);
    expect(articles).toHaveLength(total);
    expect(new Set(articles.map((article) => article.file)).size).toBe(sources.length);
  });
});

describe("prose and citation rules", () => {
  it("does not mistake table padding or fenced examples for crammed sentences", () => {
    const table = "| A | B |\n|---|---|\n| 一 | 甲。  |\n| 二 | 乙。  |\n| 三 | 丙。  |";
    const code = "```md\n甲。 乙。 丙。 丁。\n## References\n## Fake appendix\n```";
    expect(checkProse(`${table}\n\n${code}`)).toEqual([]);
  });

  it("still reports actual crammed prose and a section appended after references", () => {
    const issues = checkProse("甲。 乙。 丙。 丁。\n\n## 参考文献\n\n书目\n\n## 追加正文\n\n正文");
    expect(issues.some((issue) => issue.message.includes("run-on"))).toBe(true);
    expect(issues.some((issue) => issue.message.includes("after the bibliography"))).toBe(true);
  });
});
