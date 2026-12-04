import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import matter from "gray-matter";
import { sectionHeadings, splitSections } from "../lib/markdown-sections";
import { contentArticleCount } from "./content-count";

test("lists all psychology methods and renders an article", async ({ page }) => {
  await page.goto("/psychology/methods");

  await expect(page.getByRole("heading", { name: "现代研究方法" })).toBeVisible();
  await expect(page.locator('a[href^="/psychology/methods/"]')).toHaveCount(
    contentArticleCount("psychology/methods")
  );

  const route = "/psychology/methods/measurement-invariance-fair-comparison";
  const article = matter(readFileSync(`content${route}.mdx`, "utf8"));
  const sections = sectionHeadings(splitSections(article.content));
  expect(sections.length).toBeGreaterThan(1);
  await page.locator(`a[href="${route}"]`).click();
  await expect(page.getByRole("heading", { level: 1, name: article.data.title })).toBeVisible();
  for (const { text } of sections)
    await expect(page.getByRole("heading", { level: 2, name: text })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "参考文献" })).toBeVisible();
});
