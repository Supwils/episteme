import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import matter from "gray-matter";
import { COVERAGE_DOMAIN_COUNT } from "@/lib/knowledge-continuum-coverage-meta";
import { expectedProductionOrigin, matchesProductionUrl } from "@/lib/production-origin";
import { clickNoScriptLink } from "./fixtures/no-script-link";

const productionOrigin = expectedProductionOrigin(process.env.EPISTEME_EXPECTED_PRODUCTION_ORIGIN);
const powerGridTitle = matter(readFileSync("content/engineering/energy/power-grid.mdx", "utf8"))
  .data.title as string;

test.describe("production smoke", () => {
  test("accepts repeated search parameters without a server error", async ({ page }) => {
    const params = new URLSearchParams([
      ["q", "苏格拉底"],
      ["q", "柏拉图"],
      ["domain", "philosophy"],
      ["domain", "economics"],
    ]);
    const response = await page.goto(`/search?${params}`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("searchbox", { name: "搜索关键词" })).toHaveValue("苏格拉底");
    await expect(page.locator('a[href="/philosophy/thinkers/socrates"]').first()).toBeVisible();
  });

  test("random article lands on an article-depth path", async ({ page }) => {
    const response = await page.goto("/random");
    expect(response?.status()).toBe(200);
    const path = new URL(page.url()).pathname;
    expect(path.split("/").filter(Boolean).length).toBeGreaterThanOrEqual(3);
    expect(path).not.toBe("/daily");
    expect(path).not.toBe("/random");
  });

  test("opens the portal and reaches a server-rendered article through search", async ({
    page,
    isMobile,
  }) => {
    const pageErrors: Error[] = [];
    page.on("pageerror", (error) => pageErrors.push(error));

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: "读懂这个世界", exact: true })
    ).toBeVisible();

    await page.getByRole("button", { name: /打开搜索/ }).click();
    const search = page.getByRole("dialog", { name: "全站搜索" });
    await search.getByRole("textbox", { name: "搜索" }).fill("苏格拉底");

    // The Socrates curiosity hook shares this URL, and the desktop preview pane
    // repeats it as 「打开」; target the article's result row.
    const thinkerResult = search.locator(
      'a[role="option"][href="/philosophy/thinkers/socrates"]:not([data-kind="curiosity"])'
    );
    await expect(thinkerResult).toBeVisible();
    for (const composition of [{ isComposing: true }, { keyCode: 229 }]) {
      await search.getByRole("textbox", { name: "搜索" }).dispatchEvent("keydown", {
        key: "Enter",
        bubbles: true,
        ...composition,
      });
      await expect(search).toBeVisible();
      await expect(page).toHaveURL(/\/$/);
    }
    if (!isMobile) {
      const popupPromise = page.context().waitForEvent("page");
      await thinkerResult.click({ modifiers: ["ControlOrMeta"] });
      const popup = await popupPromise;
      await expect(popup).toHaveURL(/\/philosophy\/thinkers\/socrates$/);
      await expect(page).toHaveURL(/\/$/);
      await expect(search).toBeVisible();
      await popup.close();
    }
    await thinkerResult.click();

    await expect(page).toHaveURL(/\/philosophy\/thinkers\/socrates$/);
    await expect(page.getByRole("heading", { name: "苏格拉底", exact: true })).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test("keeps search keyboard focus out of the background and restores its trigger", async ({
    page,
  }) => {
    for (const state of ["empty", "history", "results"]) {
      await page.goto("/");
      await page.evaluate((mode) => {
        if (mode === "history")
          localStorage.setItem("uk-search-history", JSON.stringify(["苏格拉底"]));
        else localStorage.removeItem("uk-search-history");
      }, state);
      const trigger = page.getByRole("button", { name: /打开搜索/ });
      await trigger.focus();
      await trigger.press("Enter");
      const dialog = page.getByRole("dialog", { name: "全站搜索" });
      const input = dialog.getByRole("textbox", { name: "搜索" });
      await expect(input).toBeFocused();
      if (state === "empty") {
        await page.screenshot({ path: test.info().outputPath("search-focus.png") });
      }
      if (state === "results") {
        await input.fill("苏格拉底");
        await expect(
          dialog.locator('a[data-kind="thinker"][href="/philosophy/thinkers/socrates"]')
        ).toBeVisible();
      }
      await page.keyboard.press("Shift+Tab");
      expect(
        await dialog.evaluate(
          (el) => el.contains(document.activeElement) || document.activeElement === document.body
        )
      ).toBe(true);
      await dialog.locator("a[href], button, input").last().focus();
      await page.keyboard.press("Tab");
      expect(
        await dialog.evaluate(
          (el) => el.contains(document.activeElement) || document.activeElement === document.body
        )
      ).toBe(true);
      expect(await dialog.evaluate((el) => el.matches(":modal"))).toBe(true);
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
      await expect(trigger).toBeFocused();
    }
  });

  test("religion article invites the ritual lab", async ({ page }) => {
    const home = await page.goto("/religion");
    expect(home?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "宗教学" })).toBeVisible();

    const article = await page.goto("/religion/religion-foundations/ritual-and-practice");
    expect(article?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "仪式与实践" })).toBeVisible();
    await page.getByRole("link", { name: /打开实验室/ }).click();
    await expect(page).toHaveURL(/\/religion\/ritual-lab$/);
    await page.getByRole("button", { name: "阈限", exact: true }).click();
    // 页面简介也讲到「中间状态」，这里要的是实验给出的那句解释。
    await expect(page.getByText(/^中间状态：/)).toBeVisible();
  });

  test("literature article invites the narrative lab", async ({ page }) => {
    const home = await page.goto("/literature");
    expect(home?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "文学与叙事" })).toBeVisible();

    const article = await page.goto("/literature/narrative-basics/what-is-a-story");
    expect(article?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "故事是什么" })).toBeVisible();
    await page.getByRole("link", { name: /打开实验室/ }).click();
    await expect(page).toHaveURL(/\/literature\/narrative-graph$/);
  });

  test("arts article invites the perspective lab", async ({ page }) => {
    const home = await page.goto("/arts");
    expect(home?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "艺术、建筑与美学" })).toBeVisible();

    const article = await page.goto("/arts/foundations/perspective-and-space");
    expect(article?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "透视与空间：一场视觉革命" })).toBeVisible();
    await page.getByRole("link", { name: /打开实验室/ }).click();
    await expect(page).toHaveURL(/\/arts\/perspective-lab$/);
  });

  test("engineering article invites the grid-flow lab", async ({ page }) => {
    const home = await page.goto("/engineering");
    expect(home?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "工程与技术" })).toBeVisible();

    const article = await page.goto("/engineering/energy/power-grid");
    expect(article?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: powerGridTitle, exact: true })).toBeVisible();
    await page.getByRole("link", { name: /打开实验室/ }).click();
    await expect(page).toHaveURL(/\/engineering\/grid-flow$/);
  });

  test("education article invites the spacing lab", async ({ page }) => {
    const home = await page.goto("/education");
    expect(home?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "教育学与学习科学" })).toBeVisible();

    const article = await page.goto("/education/learning-foundations/what-is-learning");
    expect(article?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "什么是学习" })).toBeVisible();
    await page.getByRole("link", { name: /打开实验室/ }).click();
    await expect(page).toHaveURL(/\/education\/spacing-lab$/);
    const interval = page.getByRole("button", { name: "间隔 1 天", exact: true });
    await interval.click();
    await expect(interval).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("status")).toContainText("第 1 天复习，第 8 天测验");
  });

  test("education reading-path invite enters the sequence", async ({ page }) => {
    const response = await page.goto("/education/learning-foundations/what-is-learning");
    expect(response?.status()).toBe(200);
    await page
      .getByRole("navigation", { name: "本文所在路线" })
      .getByRole("link", { name: /从学会到国际比较/ })
      .click();
    await expect(page).toHaveURL(/path=from-learning-to-comparison/);
    const route = page.getByRole("navigation", { name: "阅读路线" });
    await expect(
      route.getByRole("link", { name: /^从学会到国际比较 目录，第 1 章/ })
    ).toHaveAttribute("href", "/read/from-learning-to-comparison#chapter-1");
    await route.getByRole("link", { name: "下一篇：教学不是灌输" }).click();
    await expect(page).toHaveURL(
      /teaching-is-not-pouring\?path=from-learning-to-comparison&step=2$/
    );
    await expect(page.getByRole("heading", { name: "教学不是灌输", exact: true })).toBeVisible();
  });

  test("restores and advances a knowledge graph thought tour", async ({ page, isMobile }) => {
    const pageErrors: Error[] = [];
    page.on("pageerror", (error) => pageErrors.push(error));

    const initialStep = isMobile ? 2 : 3;
    const tourId = isMobile ? "modern-macro-diagnosis" : "macro-politics-psychology";
    const response = await page.goto(`/knowledge-graph?tourId=${tourId}&step=${initialStep}`);
    expect(response?.status()).toBe(200);

    await expect(page.getByRole("button", { name: "连接引擎" })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    if (isMobile) {
      const detailPanel = page.getByRole("dialog", { name: /详情$/ });
      await expect(detailPanel).toHaveCount(0);
      await expect(page.getByRole("link", { name: "阅读当前文章 →" })).toBeVisible();
    }
    await expect(page.getByRole("button", { name: "下一步" })).toBeEnabled();
    await page.getByRole("button", { name: "下一步" }).click();

    await expect(page).toHaveURL(new RegExp(`tourId=${tourId}&step=${initialStep + 1}`));
    await expect(
      page.locator('button[aria-current="step"][aria-label^="聚焦路线步骤："]')
    ).toHaveCount(1);
    expect(pageErrors).toEqual([]);
  });
});

test("keeps archived practice out of public routes and discovery", async ({ request }) => {
  const index = "/mathematics/practice";
  const article = `${index}/stitch-a-one-way-inspection-route`;
  for (const path of [index, article]) {
    expect((await request.get(path)).status()).toBe(404);
  }
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toMatch(/<loc>https?:\/\/[^/]+\/[^/]+\/practice(?:\/|<)/);

  const search = await request.get("/search-index.json");
  expect(search.ok()).toBe(true);
  const { docs } = (await search.json()) as { docs: { u: string }[] };
  expect(docs.length).toBeGreaterThan(0);
  expect(docs.some(({ u }) => u.split("/")[2] === "practice")).toBe(false);
});

test.describe("progressive enhancement without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("keeps archived practice out of the legacy subject home", async ({ page }) => {
    expect((await page.goto("/psychology"))?.status()).toBe(200);
    await expect(page.locator('a[href^="/psychology/practice"]')).toHaveCount(0);
    expect((await page.request.get("/psychology/practice")).status()).toBe(404);
    expect(
      (await page.request.get("/psychology/practice/calibrate-confidence-against-answers")).status()
    ).toBe(404);
  });

  test("keeps portal content, metadata and article links readable", async ({ page, isMobile }) => {
    expect((await page.goto("/?utm_source=smoke"))?.status()).toBe(200);
    const homeCanonical = page.locator('link[rel="canonical"]');
    await expect(homeCanonical).toHaveAttribute("href", /^https?:\/\/[^/?#]+\/?$/);
    if (productionOrigin) {
      const canonical = await homeCanonical.getAttribute("href");
      expect(matchesProductionUrl(canonical, productionOrigin, "/"), canonical ?? "").toBe(true);
    }
    await expect(page).toHaveTitle("Episteme · 格致 — 读懂这个世界");
    await expect(page.getByRole("heading", { level: 1, name: "读懂这个世界" })).toBeVisible();
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      "Episteme · 格致 — 读懂这个世界"
    );
    expect(
      await page.locator('script[type="application/ld+json"]').allTextContents()
    ).toContainEqual(expect.stringContaining('"@type":"WebSite"'));
    await expect(page.locator(".domain-card")).toHaveCount(COVERAGE_DOMAIN_COUNT);
    await expect(page.locator('.domain-card[href="/anthropology"]')).toHaveCount(1);
    await expect(page.locator('.domain-card[href="/education"]')).toHaveCount(1);
    const card = page.locator('.domain-card[href="/philosophy"]');
    await clickNoScriptLink(card);
    await expect(page).toHaveURL(/\/philosophy$/);

    expect((await page.goto("/philosophy/thinkers/socrates?utm_source=smoke"))?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "苏格拉底", exact: true })).toBeVisible();
    await expect(page).toHaveTitle("苏格拉底 — 哲学");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /\/philosophy\/thinkers\/socrates$/
    );
    if (productionOrigin) {
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(
        matchesProductionUrl(canonical, productionOrigin, "/philosophy/thinkers/socrates"),
        canonical ?? ""
      ).toBe(true);
    }
    await clickNoScriptLink(page.locator('main a[href="/philosophy/thinkers/plato"]').first());
    await expect(page).toHaveURL(/\/philosophy\/thinkers\/plato$/);
    await expect(page.getByRole("heading", { name: "柏拉图", exact: true })).toBeVisible();

    if (productionOrigin && !isMobile) {
      const robots = await page.request.get("/robots.txt");
      expect(robots.ok()).toBe(true);
      const sitemapDirectives = (await robots.text()).match(/^Sitemap:\s*[^\r\n]+/gim) ?? [];
      expect(sitemapDirectives.map((line) => line.slice("Sitemap:".length).trim())).toEqual([
        `${productionOrigin}/sitemap.xml`,
      ]);

      const sitemap = await page.request.get("/sitemap.xml");
      expect(sitemap.ok()).toBe(true);
      const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
        (match) => match[1]!
      );
      expect(urls.length).toBeGreaterThan(0);
      expect(urls.find((url) => !matchesProductionUrl(url, productionOrigin))).toBeUndefined();
    }
  });
});

test.describe("portal astrolabe", () => {
  test("sweeps subjects with the arrow keys and enters one with Enter", async ({ page }) => {
    await page.goto("/");
    const readout = page.locator(".astrolabe-readout__title");
    const aimed = page.locator(".astrolabe__wedge.is-selected");
    await expect(aimed).toHaveCount(1);
    await expect(page.locator(".astrolabe-readout__steps li")).toHaveCount(5);
    const first = await readout.textContent();

    // The wedges are server-rendered; the roving tabindex appears only once the
    // controller has hydrated and is listening for keys.
    await expect(page.locator('.astrolabe__wedge[tabindex="0"]')).toHaveCount(1);
    await aimed.focus();
    await page.keyboard.press("ArrowRight");
    await expect(readout).not.toHaveText(first ?? "");
    await expect(page.locator(".astrolabe-readout__steps li")).toHaveCount(5);
    const next = await page.evaluate(() => document.activeElement?.getAttribute("data-wedge"));
    expect(next).toBeTruthy();
    await expect(page.locator('.astrolabe__wedge[tabindex="0"]')).toHaveCount(1);

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(new RegExp(`/${next}$`));
  });
});

test.describe("reduced-motion portal", () => {
  test("keeps hydrated content visible without scroll transforms", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.getByRole("button", { name: /打开搜索/ }).click();
    await expect(page.getByRole("textbox", { name: "搜索" })).toBeFocused();
    await page.keyboard.press("Escape");
    const lastCard = page.locator(".domain-card").last();
    await lastCard.scrollIntoViewIfNeeded();
    await expect(lastCard).toHaveCSS("opacity", "1");
    await expect(lastCard).toHaveCSS("transform", "none");
    // The astrolabe's one entrance (ring engraving, rule swing) is skipped.
    expect(
      await page.evaluate(
        () =>
          document.getAnimations().filter((animation) => {
            const target = (animation.effect as KeyframeEffect | null)?.target;
            return target instanceof Element && target.closest(".astrolabe");
          }).length
      )
    ).toBe(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)
    ).toBe(true);
  });
});
