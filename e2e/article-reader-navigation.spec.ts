import { expect, test } from "@playwright/test";
import { getBacklinks } from "../lib/backlinks-index";

const article = "/mathematics/concepts/probability";

test("keeps the reading exits before a complete, grouped citation list", async ({ page }) => {
  await page.goto(article);
  const exits = page.getByRole("navigation", { name: "读完之后" });
  const references = page.getByRole("region", { name: "被引用" });
  const exitsBox = await exits.boundingBox();
  const referencesBox = await references.boundingBox();
  expect(exitsBox && referencesBox && exitsBox.y + exitsBox.height <= referencesBox.y).toBe(true);

  const expected = getBacklinks(article).filter((link) => link.url !== article);
  await expect(references.locator("a")).toHaveCount(expected.length);
  await expect(references.locator("details[open]")).toHaveCount(0);
  const group = references.locator("details").first();
  const firstLink = group.locator("a").first();
  await expect(firstLink).toBeHidden();
  await group.locator("summary").click();
  await expect(firstLink).toBeVisible();
  await group.locator("summary").press("Enter");
  await expect(firstLink).toBeHidden();
});

test("shares the selected section in a new tab and returns to the previous section", async ({
  page,
  context,
  isMobile,
}) => {
  await page.goto(article);
  const firstJump = page.getByRole("link", { name: "往下看核心章节" });
  await firstJump.click();
  const previous = page.url();
  if (isMobile) {
    await page.getByRole("button", { name: "目录", exact: true }).click();
  }
  const toc = isMobile
    ? page.getByRole("dialog", { name: "目录" })
    : page.getByRole("navigation", { name: "目录" });
  const referenceId = "参考文献";
  await toc.getByRole("link", { name: referenceId, exact: true }).click();
  const heading = page.locator('[id="参考文献"]');
  await expect(heading).toBeFocused();
  expect(decodeURIComponent(new URL(page.url()).hash)).toBe("#" + referenceId);

  const shared = await context.newPage();
  await shared.goto(page.url());
  await expect(shared.locator('[id="参考文献"]')).toBeInViewport();
  await shared.close();

  await page.goBack();
  await expect(page).toHaveURL(previous);
  await expect(page.locator(":target")).toBeInViewport();
});
