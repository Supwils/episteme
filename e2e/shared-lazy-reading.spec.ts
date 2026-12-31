import { expect, test } from "@playwright/test";
import { clickNoScriptLink } from "./fixtures/no-script-link";

test.use({ javaScriptEnabled: false });
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("uses the site directory, domain header and search without hydration", async ({ page }) => {
  await page.goto("/knowledge-graph");
  const index = page.getByRole("region", { name: "按学科浏览" });
  await expect(page.getByRole("group", { name: /个学科和它们之间的联系/ })).toBeInViewport();
  await expect(index.getByRole("heading", { name: "按学科浏览" })).toBeVisible();
  await clickNoScriptLink(index.getByRole("link", { name: "数学与逻辑", exact: true }));
  const menu = page.locator("header summary").filter({ hasText: "导航" }).first();
  await menu.focus();
  await page.keyboard.press("Enter");
  await clickNoScriptLink(
    page.locator("header details[open]").getByRole("link", { name: "全站搜索" })
  );
  await expect(page).toHaveURL(/\/search$/);
});

test("opens the native confluence directory from a shared fragment", async ({ page }) => {
  await page.goto("/?confluence=ai-governance#knowledge-confluence");
  const nav = page.locator(":target");
  await expect(nav).toBeInViewport();
  await clickNoScriptLink(nav.getByRole("link", { name: "AI 治理" }));
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AI 治理");
});

test("reads timelines and opens a visible philosophy directory card", async ({ page }) => {
  for (const path of ["/mathematics/timeline", "/philosophy/timeline"]) {
    await page.goto(path);
    const heading = page.locator("main h2, main h3").first();
    await expect(heading).toBeVisible();
    expect(await heading.evaluate((el) => el.checkVisibility({ opacityProperty: true }))).toBe(
      true
    );
  }
  await page.goto("/philosophy/questions");
  const link = page.locator("main a[href^='/philosophy/questions/']").first();
  expect(await link.evaluate((el) => el.checkVisibility({ opacityProperty: true }))).toBe(true);
  await clickNoScriptLink(link);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("opens each history reading entry outside the segment loading boundary", async ({ page }) => {
  for (const view of ["atlas", "graph", "map", "lessons", "scholarly"]) {
    await page.goto(`/human-history/${view}`);
    const link = page.locator(`a[href="/human-history/reading/${view}"]`).first();
    await expect(link).toBeVisible();
    await clickNoScriptLink(link);
    await expect(page.locator("article h1")).toBeVisible();
  }
});

test("reads a concept relation and follows its published detail page", async ({ page }) => {
  await page.goto("/philosophy/concepts/map");
  const section = page
    .locator("section")
    .filter({ has: page.getByRole("heading", { name: "概念之间的关系" }) });
  await clickNoScriptLink(section.getByRole("link").first());
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("reads the selected clade from a native tree link", async ({ page }) => {
  await page.goto("/life-science/tree");
  await clickNoScriptLink(page.getByRole("link", { name: /氧气从哪一类细菌来/ }));
  const clade = page.getByRole("region", { name: "所选类群" });
  await expect(clade.getByRole("heading")).toContainText("蓝细菌");
  await expect(clade.getByRole("link").first()).toBeVisible();
  await clickNoScriptLink(
    page.getByRole("navigation", { name: "浏览相邻类群" }).getByRole("link", { name: "三域分类" })
  );
  await expect(page).toHaveURL(/model=classification/);
  await expect(clade.getByRole("heading")).toContainText("蓝细菌");
  await clickNoScriptLink(
    page.getByRole("navigation", { name: "浏览相邻类群" }).getByRole("link", { name: /上一级/ })
  );
  await expect(
    page.getByRole("region", { name: "所选类群" }).getByRole("heading")
  ).not.toContainText("蓝细菌");
});

test("exposes the molecule record and server-rendered article diagrams", async ({ page }) => {
  await page.goto("/molecules");
  const figures = page.locator("main figure");
  for (const figure of await figures.all()) {
    const link = figure.locator("figcaption a");
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", /https:\/\/www\.rcsb\.org\/structure\/\w{4}$/);
  }
  await page.goto("/mathematics/concepts/fractal");
  await expect(page.getByRole("img", { name: /谢尔宾斯基三角形/ })).toBeVisible();
  await expect(page.getByText("示意正在载入")).toHaveCount(0);
});
