import { expect, test } from "@playwright/test";
import { LESSONS } from "../content/human-history/data/lessons.js";
import { REFERENCES } from "../content/human-history/data/references.js";
import { SCHOLARLY_BATCH_1 } from "../content/human-history/data/scholarly/scholarly-batch-1.js";
import { SCHOLARLY_SUMMARIES } from "../subjects/history/lib/scholarly-data";
import { CIVILIZATIONS, DIMENSIONS } from "../subjects/history/lib/civilization-comparison";
import { LESSON_CONCLUSION } from "../subjects/history/lib/lesson-conclusion";
import { FEATURED_EVENTS } from "../subjects/history/lib/featured-timeline";
import { clickNoScriptLink } from "./fixtures/no-script-link";

test.use({ javaScriptEnabled: false });

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("reads every civilization and all six radar scores without operating the chart", async ({
  page,
}) => {
  await page.goto("/human-history/civilizations");
  await expect(page.locator(".history-visual-interactive")).toBeHidden();
  await clickNoScriptLink(page.getByRole("link", { name: "查阅全部文明的六维评分与史实" }));
  const sections = page.getByRole("article").locator("section");
  expect(
    await sections.evaluateAll((items) =>
      items.map((item) => ({
        name: item.querySelector("h2")?.textContent,
        description: item.querySelector("p + p")?.textContent,
        scores: [...item.querySelectorAll("dl > div")].map((row) => [
          row.querySelector("dt")?.textContent,
          row.querySelector("dd")?.textContent,
        ]),
      }))
    )
  ).toEqual(
    CIVILIZATIONS.map((civ) => ({
      name: civ.name,
      description: civ.fact,
      scores: DIMENSIONS.map(({ key, label }) => [label, `${civ.scores[key]} / 10`]),
    }))
  );
});

test("opens the lecture directory and reads the pages, facts and references of a lecture", async ({
  page,
}) => {
  await page.goto("/human-history/scholarly");
  await clickNoScriptLink(page.getByRole("link", { name: "按篇阅读全部深度讲稿" }));
  const article = page.getByRole("article");
  const entries = article.locator("li a");
  expect(await entries.allTextContents()).toEqual(Object.keys(SCHOLARLY_SUMMARIES));
  expect(await entries.evaluateAll((links) => links.map((a) => a.getAttribute("href")))).toEqual(
    Object.keys(SCHOLARLY_SUMMARIES).map(
      (t) => `/human-history/reading/scholarly/${encodeURIComponent(t)}`
    )
  );
  const title = "农业革命";
  const lecture = SCHOLARLY_BATCH_1[title]!;
  await clickNoScriptLink(article.getByRole("link", { name: title, exact: true }));
  await expect(article.getByRole("heading", { level: 1, name: title })).toBeVisible();
  const pages = article.locator('section:has(> h2[id^="page-"])');
  expect(await pages.locator("h2").allTextContents()).toEqual(lecture.pages.map((p) => p.title));
  expect(await pages.locator("p").allTextContents()).toEqual(lecture.pages.map((p) => p.body));
  const facts = article
    .locator("section")
    .filter({ has: page.getByRole("heading", { name: "事实卡" }) });
  expect(await facts.locator("li").allTextContents()).toEqual(lecture.facts);
  await expect(article.locator("blockquote")).toContainText(lecture.quote.author);
  for (const key of lecture.references) {
    await expect(
      article.getByRole("listitem").filter({ hasText: REFERENCES[key]!.title })
    ).toBeVisible();
  }
  await clickNoScriptLink(article.getByRole("link", { name: `阅读“${title}”事件条目` }));
  await expect(page.getByRole("heading", { level: 1 })).toContainText(title);
});

test("opens a lesson case with the keyboard and follows its lecture", async ({ page }) => {
  await page.goto("/human-history/lessons");
  await clickNoScriptLink(page.getByRole("link", { name: "按主题阅读全部历史案例" }));
  const article = page.getByRole("article");
  expect(await article.locator("section[id] > h2").allTextContents()).toEqual(
    LESSONS.map((theme) => theme.title)
  );
  expect(await article.locator("summary").allTextContents()).toEqual(
    LESSONS.flatMap((theme) => theme.cases.map((entry) => entry.title))
  );
  const conclusion = article.locator("section").filter({
    has: page.getByRole("heading", { name: "历史给我们的终极启示" }),
  });
  await expect(conclusion.locator("h3")).toHaveText(
    LESSON_CONCLUSION.points.map((point) => point.title)
  );
  const entry = LESSONS[0]!.cases[0]!;
  const details = article
    .locator("details")
    .filter({ has: page.getByText(entry.title, { exact: true }) });
  await details.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(details.getByText(entry.summary, { exact: true })).toBeVisible();
  await expect(
    details.getByText(entry.detail.split("\n\n").at(-1)!, { exact: true })
  ).toBeVisible();
  await expect(details.getByRole("link", { name: "凯撒", exact: true })).toHaveAttribute(
    "href",
    `/human-history/figures/${encodeURIComponent("凯撒")}`
  );
  await expect(details.getByRole("link", { name: "罗马帝国", exact: true })).toHaveAttribute(
    "href",
    `/human-history/events/${encodeURIComponent("罗马帝国")}`
  );
  await clickNoScriptLink(details.getByRole("link", { name: "《罗马帝国》讲稿" }));
  await expect(page.getByRole("article").getByRole("heading", { level: 1 })).toHaveText("罗马帝国");
});

test("reads the home timeline's own featured events without loading its widget", async ({
  page,
}) => {
  await page.goto("/human-history");
  const region = page.getByRole("region", { name: "关键事件时间线" });
  await expect(region.getByRole("button", { name: "展开交互时间线" })).toBeHidden();
  await expect(region.getByRole("link", { name: "进入完整时间线" })).toBeVisible();
  await clickNoScriptLink(region.getByRole("link", { name: "阅读精选事件文字版" }));
  const events = page.getByRole("article").locator("details");
  await expect(events).toHaveCount(FEATURED_EVENTS.length);
  const event = FEATURED_EVENTS.at(-1)!;
  const details = events.filter({ has: page.locator("summary", { hasText: event.title }) });
  await details.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(details.getByText(event.longDesc!, { exact: true })).toBeVisible();
});
