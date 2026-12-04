import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import matter from "gray-matter";
import { listContentSlugs } from "../lib/content-paths";
import { sectionHeadings, splitSections } from "../lib/markdown-sections";

test("lists all climate-risk articles and renders an article", async ({ page }) => {
  await page.goto("/earth-science/climate-risks");

  await expect(page.getByRole("heading", { name: "气候风险与归因" })).toBeVisible();
  const expected = listContentSlugs("content/earth-science/climate-risks")
    .map((slug) => `/earth-science/climate-risks/${slug}`)
    .sort();
  const articles = page.locator('a[href^="/earth-science/climate-risks/"]');
  await expect(articles).toHaveCount(expected.length);
  expect(
    await articles.evaluateAll((links) => links.map((link) => link.getAttribute("href")).sort())
  ).toEqual(expected);

  const route = "/earth-science/climate-risks/extreme-event-attribution";
  const article = matter(readFileSync(`content${route}.mdx`, "utf8"));
  const sections = sectionHeadings(splitSections(article.content));
  expect(sections.length).toBeGreaterThan(1);
  await page.locator(`a[href="${route}"]`).click();
  await expect(page.getByRole("heading", { level: 1, name: article.data.title })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: sections[0]!.text })).toBeVisible();
  await expect(page.getByRole("heading", { name: "参考文献" })).toBeVisible();
});
