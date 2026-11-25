import { expect, test } from "@playwright/test";
import { summitAnchor, summitNodeHref } from "@/lib/summit-anchor";
import { clickNoScriptLink } from "./fixtures/no-script-link";

const article = "/philosophy/concepts/effective-altruism-detail";
const nodeId = "philosophy:effective-altruism-detail";
const legacyHref = "/knowledge-summit/philosophy#summit-node-206";

test("opens the article named by a previously published summit link", async ({ page }) => {
  await page.goto(legacyHref);
  const panel = page.getByRole("dialog");
  await expect(panel.getByRole("link", { name: "开始阅读" })).toHaveAttribute("href", article);
  await page.goto("/knowledge-summit/philosophy#summit-node-999999");
  await expect(page.getByText("这条链接对应的条目已不在本学科目录中。")).toBeVisible();
  await expect(panel).toHaveCount(0);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("follows the article exit and both native summit fragments", async ({ page }) => {
    await page.goto(article);
    const exit = page.getByRole("link", { name: "在格致山中查看" });
    await expect(exit).toHaveAttribute("href", summitNodeHref("philosophy", nodeId));
    await clickNoScriptLink(exit);
    await expect(page.locator(":target")).toHaveAttribute("id", summitAnchor(nodeId));
    await expect(page.locator(":target")).toHaveAttribute("href", article);
    await page.goto(legacyHref);
    await expect(page.locator(":target a")).toHaveAttribute("href", article);
  });
});

test("falls back to the directory when the 3D card and layout revisions differ", async ({
  page,
}) => {
  await page.route("**/summit-cards.json", async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, json: { ...(await response.json()), revision: "older" } });
  });
  await page.goto("/knowledge-summit");
  if (await page.evaluate(() => matchMedia("(max-width: 767px)").matches)) {
    await page.getByRole("button", { name: "看立体" }).click();
  }
  await expect(page.getByText("立体图没有载入。平面图和目录仍然可用。")).toBeVisible();
  await expect(page.getByRole("heading", { name: "按学科查阅" })).toBeVisible();
});
