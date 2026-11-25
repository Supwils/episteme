import { expect, test } from "@playwright/test";
import { READING_PATHS } from "../lib/reading-paths";

test("finds an education route by subject and enters its first chapter", async ({ page }) => {
  const route = READING_PATHS.find((path) => path.domain === "education")!;
  const chapter = route.steps[0]!;
  await page.goto("/read");
  await expect(page.getByRole("link", { name: /^查看《.*》目录$/ })).toHaveCount(
    READING_PATHS.length
  );
  await page
    .getByRole("navigation", { name: "按学科查找阅读路线" })
    .getByRole("link", { name: /教育学/ })
    .click();
  const group = page.getByRole("region", { name: "生命与心灵" });
  await expect(group.getByRole("heading", { name: "生命与心灵" })).toBeInViewport();
  await group.getByRole("link", { name: `首章 ${chapter.title}` }).click();
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === chapter.href &&
      url.searchParams.get("path") === route.slug &&
      url.searchParams.get("step") === "1"
  );
  await expect(
    page.getByRole("heading", { name: chapter.title, exact: true }).first()
  ).toBeVisible();
});

test("phone navigation opens the subject directory on the current homepage", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile);
  await page.goto("/");
  await page.getByRole("button", { name: "打开菜单" }).click();
  const drawer = page.getByRole("dialog", { name: "导航" });
  await drawer.getByRole("link", { name: /查看学科目录/ }).click();
  await expect(drawer).toHaveCount(0);
  await expect(page.locator("#atlas-title")).toBeInViewport();
});
