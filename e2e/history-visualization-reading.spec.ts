import { expect, test } from "@playwright/test";
import { ATLAS_ERAS } from "../content/human-history/data/atlas-content";
import { clickNoScriptLink } from "./fixtures/no-script-link";

test.use({ javaScriptEnabled: false });

test("reads an atlas scene through native navigation and keyboard disclosure", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/human-history/atlas");
  await expect(page.locator(".history-visual-interactive")).toBeHidden();
  await clickNoScriptLink(page.getByRole("link", { name: "按时代阅读全部历史场景" }));
  const article = page.getByRole("article");
  await expect(article.getByRole("heading", { name: "历史图谱文字版" })).toBeVisible();
  const topic = ATLAS_ERAS[0]!.topics[0]!;
  const disclosure = article
    .locator("details")
    .filter({ has: page.getByText(topic.name, { exact: true }) });
  await disclosure.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(disclosure.getByText(topic.scenes[0]!.body, { exact: true })).toBeVisible();
  const fits = await article.evaluate((element) => {
    const root = document.documentElement;
    return (
      parseFloat(getComputedStyle(element).paddingLeft) > 0 && root.scrollWidth <= root.clientWidth
    );
  });
  expect(fits).toBe(true);
});
