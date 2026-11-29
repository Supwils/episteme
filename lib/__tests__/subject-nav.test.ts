import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { KNOWLEDGE_DOMAINS } from "../new-domains";
import { DOMAINS } from "../data";
import { getSubjectNav, SUBJECT_NAV } from "../subject-nav";

// These index routes intentionally redirect to the timeline, which is a tab.
const REDIRECTING_COLLECTIONS = new Set(["/human-history/eras", "/human-history/events"]);

describe("subject navigation", () => {
  it("registers exactly the published domain catalog", () => {
    expect(Object.keys(SUBJECT_NAV).sort()).toEqual(DOMAINS.map((domain) => domain.id).sort());
  });

  it.each(DOMAINS.map((domain) => domain.id))(
    "keeps %s collections reachable through unique, existing header routes",
    (domain) => {
      const config = getSubjectNav(domain)!;
      const hrefs = [...config.items, ...(config.more ?? [])].map((item) => item.href);
      const archivedPractice = `/${domain}/practice`;
      expect(config.home).toBe(`/${domain}`);
      expect(new Set(hrefs).size).toBe(hrefs.length);
      expect(hrefs).not.toContain(archivedPractice);
      for (const href of [config.home, ...hrefs]) {
        expect(fs.existsSync(path.join(process.cwd(), "app", href, "page.tsx")), href).toBe(true);
      }

      const root = path.join(process.cwd(), "app", domain);
      const collections = fs
        .readdirSync(root, { withFileTypes: true })
        .filter(
          (entry) =>
            entry.isDirectory() &&
            fs.existsSync(path.join(root, entry.name, "page.tsx")) &&
            fs.existsSync(path.join(root, entry.name, "[slug]/page.tsx"))
        )
        .map((entry) => `/${domain}/${entry.name}`)
        .filter((href) => href !== archivedPractice && !REDIRECTING_COLLECTIONS.has(href));
      expect(hrefs).toEqual(expect.arrayContaining(collections));
    }
  );

  it("keeps every psychology content section reachable from its header", () => {
    const sections = fs
      .readdirSync(path.join(process.cwd(), "content/psychology"), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => `/psychology/${entry.name}`)
      .sort();
    const navigation = getSubjectNav("psychology");

    expect(navigation?.items.map((item) => item.href).sort()).toEqual(sections);
    expect(navigation?.items.find((item) => item.href.endsWith("/methods"))?.label).toBe(
      "研究方法"
    );
    expect(navigation?.accent).toBe("#cc7a9e");
  });

  it("keeps engine domain sections and tools in their headers", () => {
    for (const [domain, config] of Object.entries(KNOWLEDGE_DOMAINS)) {
      const navigation = getSubjectNav(domain);
      const hrefs = navigation?.items.map((item) => item.href);

      for (const section of config.sections) {
        expect(hrefs, domain).toContain(`/${domain}/${section.key}`);
      }
      expect(hrefs, domain).toContain(`/${domain}/frontier`);
      for (const tool of config.tools ?? []) {
        expect(
          navigation?.more?.map((item) => item.href),
          domain
        ).toContain(tool.href);
      }
    }
  });
});
