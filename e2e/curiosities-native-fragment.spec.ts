import { expect, test } from "@playwright/test";

// A DOM trace snapshot can force an early layout and change native fragment scrolling in WebKit.
test.use({
  javaScriptEnabled: false,
  trace: { mode: "retain-on-failure", snapshots: false },
});

const bibleCodeCard = "#curiosity-religion-bible-code-is-multiple-testing";

test("opens a search result at its card without JavaScript", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`/search?q=${encodeURIComponent("圣经密码")}`);
  await page.locator(`a[href="/curiosities${bibleCodeCard}"]`).click();
  await expect(page).toHaveURL(
    (url) => url.pathname === "/curiosities" && url.hash === bibleCodeCard
  );
  await expect(page.locator(":target")).toContainText("圣经密码");
  await expect(page.locator(bibleCodeCard)).toBeInViewport();
  expect(errors).toEqual([]);
});
