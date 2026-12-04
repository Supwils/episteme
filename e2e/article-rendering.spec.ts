import { expect, test, type Page } from "@playwright/test";
import { repeatedFootnoteArticle } from "./fixtures/repeated-footnote";

const errors = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const messages: string[] = [];
  errors.set(page, messages);
  page.on("pageerror", (error) => messages.push(`${page.url()}: ${error.message}`));
});
test.afterEach(({ page }) => expect(errors.get(page)).toEqual([]));

test("credits the editorial organization on articles about historical figures", async ({
  page,
}) => {
  for (const route of [
    "/philosophy/experiments/trolley-problem",
    "/philosophy/dialogues/apology",
    "/philosophy/isms/absolutism",
    "/philosophy/schools/african-philosophy",
    "/philosophy/questions/am-i-still-me-personal-identity",
    "/mathematics/paradoxes/banach-tarski",
    "/mathematics/dialogues/bourbaki-poincare",
    "/life-science/dialogues/darwin-lyell",
  ]) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status(), route).toBe(200);
    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    const article = scripts
      .map((text) => JSON.parse(text))
      .find((item) => item["@type"] === "Article");
    expect(article?.author, route).toEqual({ "@type": "Organization", name: "Episteme · 格致" });
  }
});

test("keeps registered article images responsive, loaded and attributed", async ({
  page,
}, testInfo) => {
  await page.goto("/arts/foundations/seeing-and-perception");
  const image = page.locator('img[src*="arts-descartes-ocular-refraction"]').first();
  await image.scrollIntoViewIfNeeded();
  await expect(image).toBeVisible();
  await expect(image).toHaveAttribute("srcset", /640w/);
  await expect(image).toHaveAttribute("width", /^\d+$/);
  await expect(image).toHaveAttribute("height", /^\d+$/);
  await expect
    .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBeGreaterThan(0);
  await expect(image.locator("..").locator("figcaption")).toContainText("CC BY 4.0");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true
  );
  await page.screenshot({ path: testInfo.outputPath("registered-image.png") });
});

test("keeps repeated footnote citations unique and returns to the chosen citation", async ({
  page,
}) => {
  const sample = repeatedFootnoteArticle();
  await page.goto(sample.url);
  const references = page.locator(`a[href="#${sample.id}"]`);
  await expect(references).toHaveCount(sample.count);
  const note = page.locator(`[id="${sample.id}"]`);
  const referenceIds = await references.evaluateAll((links) => links.map((link) => link.id));
  expect(
    await note
      .locator(".md-footnotes__back")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")))
  ).toEqual(referenceIds.map((id) => `#${id}`));
  const reference = references.nth(1);
  const anchor = await reference.getAttribute("id");
  expect(anchor).toBeTruthy();
  await reference.click();
  await expect(page).toHaveURL(new RegExp(`#${sample.id}$`));
  await expect(note).toBeVisible();
  await note.locator(`a[href="#${anchor}"]`).click();
  await expect(page).toHaveURL(new RegExp(`#${anchor}$`));
  const ids = await page
    .locator(".md-prose [id]")
    .evaluateAll((elements) => elements.map((element) => element.id));
  expect(new Set(ids).size).toBe(ids.length);
});

test("keeps code literal, formulas rendered and Wiki previews usable", async ({
  page,
  isMobile,
}) => {
  await page.goto("/computer-science/theory/logic-and-computation");
  const article = page.locator(".article-reading-surface");
  await expect(article.locator("pre code").filter({ hasText: "sort :" })).toBeVisible();
  await expect(article.locator('[role="math"]').first()).toBeAttached();
  const link = article
    .locator('a[href="/computer-science/theory/lambda-calculus-type-theory"]')
    .first();
  await link.scrollIntoViewIfNeeded();
  if (isMobile) {
    await link.tap();
    const preview = page.getByRole("group", { name: /的阅读预览$/ });
    const follow = preview.getByRole("link", { name: "前往阅读 →" });
    await expect(follow).toBeVisible();
    await expect(follow).toHaveAttribute(
      "href",
      "/computer-science/theory/lambda-calculus-type-theory"
    );
  } else {
    await link.focus();
    await expect(page.getByRole("tooltip")).toBeVisible();
  }
  await expect(page).toHaveURL(/\/computer-science\/theory\/logic-and-computation$/);
});

test("keeps generated reading fragments attached to exactly one target", async ({ page }) => {
  await page.addInitScript(() => {
    const state = window as Window & { initialServerArticle?: Element };
    const observer = new MutationObserver(() => {
      const article = document.querySelector(".article-reading-surface");
      if (article) {
        state.initialServerArticle = article;
        observer.disconnect();
      }
    });
    observer.observe(document, { childList: true, subtree: true });
  });
  for (const route of [
    "/arts/foundations/seeing-and-perception",
    "/computer-science/theory/logic-and-computation",
    "/cosmology/frontier/desi-dark-energy",
  ]) {
    await page.goto(route);
    await expect(page.locator(".toc-rail")).toBeAttached();
    expect(
      await page.evaluate(() => {
        const state = window as Window & { initialServerArticle?: Element };
        return state.initialServerArticle === document.querySelector(".article-reading-surface");
      }),
      `${route}: hydration must reuse the server article`
    ).toBe(true);
    const issues = await page.locator(".article-reading-surface").evaluate((article) => {
      const ids = Array.from(article.querySelectorAll("[id]"), (element) => element.id);
      const documentIds = Array.from(document.querySelectorAll("[id]"), (element) => element.id);
      const problems = new Set(ids).size === ids.length ? [] : ["duplicate id"];
      for (const link of article.querySelectorAll(
        'a[data-heading-anchor], a.md-footnotes__back, a[id^="fnref-"]'
      )) {
        const href = link.getAttribute("href") ?? "";
        const target = decodeURIComponent(href.slice(1));
        if (!href.startsWith("#") || documentIds.filter((id) => id === target).length !== 1)
          problems.push(href);
      }
      return problems;
    });
    expect(issues, route).toEqual([]);
  }
});

test("jumps in the physics reading container and updates progress", async ({ page, isMobile }) => {
  const response = await page.goto(
    "/universe-physics/knowledge-base/经典物理--lagrangian-hamiltonian-mechanics"
  );
  expect(response?.status()).toBe(200);
  const scrollContainer = page.locator("[data-reading-scroll-container]");
  const progress = scrollContainer.locator("[data-reading-progress]");
  const toc = isMobile
    ? page.getByRole("dialog", { name: "目录" })
    : page.getByRole("navigation", { name: "目录" });
  if (isMobile) {
    await page.getByRole("button", { name: "目录", exact: true }).click();
    await expect(toc).toBeVisible();
    await expect(scrollContainer).toHaveCSS("overflow-y", "hidden");
  }
  const section = toc.getByRole("link").nth(4);
  const fragment = (await section.getAttribute("href")) ?? "";
  expect(fragment).toMatch(/^#.+/);
  const heading = page.locator(`[id=${JSON.stringify(decodeURIComponent(fragment.slice(1)))}]`);
  await section.click();
  if (isMobile) await expect(toc).toBeHidden();
  await expect(heading).toBeFocused();
  await expect(heading).toBeInViewport();
  await expect(scrollContainer).toHaveCSS("overflow-y", "auto");
  await expect
    .poll(() => scrollContainer.evaluate((element) => element.scrollTop))
    .toBeGreaterThan(0);
  await expect
    .poll(() => progress.evaluate((element) => element.style.transform))
    .not.toBe("scaleX(0)");
});

test.describe("article without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("keeps image attribution and the following prose in the server document", async ({
    page,
  }) => {
    const response = await page.goto("/arts/foundations/seeing-and-perception");
    expect(response?.status()).toBe(200);
    const figure = page.locator("figure").filter({
      has: page.locator('img[src*="arts-descartes-ocular-refraction"]'),
    });
    await expect(figure.locator("figcaption")).toContainText("CC BY 4.0");
    await expect(figure.locator("xpath=following::p[1]")).toContainText("视网膜");
    await expect(
      page.getByRole("heading", { level: 2, name: "清晰的地方会随注视移动", exact: true })
    ).toBeAttached();
  });
});
