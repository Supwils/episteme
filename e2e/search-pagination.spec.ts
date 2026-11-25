import { expect, test } from "@playwright/test";

test("a shared search page keeps its domain and place after opening an article", async ({
  page,
}) => {
  await page.goto("/search?q=黑洞&domain=cosmology");
  const pager = page.getByRole("navigation", { name: "搜索结果分页" });
  await pager.getByRole("link", { name: "下一页" }).click();
  await expect(page).toHaveURL(/domain=cosmology&page=2$/);
  const results = page.getByTestId("body-results");
  await expect(results.getByRole("heading")).toContainText("第 21–");
  const article = results.locator("li").last().locator("a").first();
  const title = await article.innerText();
  await article.click();
  await expect(page).not.toHaveURL(/\/search\?/);
  await page.goBack();
  await expect(page).toHaveURL(/domain=cosmology&page=2$/);
  await expect(article).toHaveText(title);
  await expect(article).toBeInViewport();
});

test("a passage link brings the words shown in the search excerpt into view", async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== "chromium", "Checks native text-fragment scrolling in Chromium");
  await page.goto("/search?q=黑洞&domain=economics");
  const hit = page
    .getByTestId("body-results")
    .getByRole("listitem")
    .filter({ hasText: "日元套利交易" });
  await hit.getByRole("link", { name: "跳到匹配段落" }).click();
  await expect(page).toHaveURL(/yen-carry-trade/);
  const paragraph = page.locator("article p").filter({ hasText: "流动性黑洞" }).first();
  await expect(paragraph).toBeInViewport();
});
