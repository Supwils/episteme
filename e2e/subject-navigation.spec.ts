import { expect, test } from "@playwright/test";

test("narrow subject headers leave usable space for sections beside the tools menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/religion");
  const nav = page.getByRole("navigation", { name: "宗教学导航", exact: true });
  const first = nav.getByRole("link", { name: "宗教基础", exact: true });
  expect(await first.evaluate((link) => link.parentElement!.clientWidth)).toBeGreaterThanOrEqual(
    48
  );
  await first.click();
  await expect(page).toHaveURL(/\/religion\/religion-foundations$/);
  await expect(first).toHaveAttribute("aria-current", "page");

  await nav.getByRole("button", { name: "更多", exact: true }).press("ArrowDown");
  const menu = nav.getByRole("menu", { name: "更多", exact: true });
  await expect(menu).toBeVisible();
  const bounds = await menu.boundingBox();
  expect(bounds!.x).toBeGreaterThanOrEqual(0);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(320);
});

test("history back and forward dismiss the subject menu without reloading", async ({ page }) => {
  await page.goto("/human-history/knowledge");
  const nav = page.getByRole("navigation", { name: "人类历史导航", exact: true });
  const knowledge = nav.getByRole("link", { name: "知识库", exact: true });
  const bounds = await knowledge.boundingBox();
  expect(bounds!.height).toBeGreaterThanOrEqual(24);

  await nav.getByRole("link", { name: "人物", exact: true }).click();
  await expect(page).toHaveURL(/\/human-history\/figures$/);
  await expect(nav.getByRole("link", { name: "人物", exact: true })).toHaveAttribute(
    "aria-current",
    "page"
  );
  const documentKey = await page.evaluate(() => {
    const key = crypto.randomUUID();
    document.documentElement.dataset.navigationReview = key;
    return key;
  });

  const more = nav.getByRole("button", { name: "更多", exact: true });
  const menu = nav.getByRole("menu", { name: "更多", exact: true });
  for (const direction of ["back", "forward"] as const) {
    await more.focus();
    await more.press("ArrowDown");
    await expect(menu).toBeVisible();

    if (direction === "back") await page.goBack();
    else await page.goForward();

    await expect(page).toHaveURL(
      direction === "back" ? /\/human-history\/knowledge$/ : /\/human-history\/figures$/
    );
    await expect(menu).toBeHidden();
    await expect(more).toHaveAttribute("aria-expanded", "false");
    expect(await page.locator("html").getAttribute("data-navigation-review")).toBe(documentKey);
  }
});
