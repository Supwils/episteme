import { expect, test } from "@playwright/test";
import { clickNoScriptLink } from "./fixtures/no-script-link";

test.describe("history timeline without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("reaches the server-rendered events from the timeline", async ({ page }) => {
    await page.goto("/human-history/timeline");
    await expect(page.getByRole("heading", { level: 1, name: "时间线" })).toBeVisible();
    await clickNoScriptLink(page.getByRole("link", { name: "从远古时期开始，按时代阅读历史事件" }));
    await expect(page).toHaveURL(/\/human-history\/eras\/prehistoric$/);
    await expect(page.getByRole("heading", { level: 1, name: "远古时期" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "重大事件年表" })).toBeVisible();
    await expect(page.getByRole("link", { name: "农业革命", exact: true })).toBeVisible();
    const eras = page.locator("section").filter({
      has: page.getByRole("heading", { name: "其他时代" }),
    });
    await clickNoScriptLink(eras.getByRole("link", { name: "古典时期", exact: true }));
    await expect(page.getByRole("heading", { level: 1, name: "古典时期" })).toBeVisible();
  });
});

test("loads the secondary history timeline only after explicit interaction", async ({ page }) => {
  await page.goto("/human-history");

  const eras = page.getByRole("region", { name: "七大时代" });
  await expect(eras.locator(".era-strip__era")).toHaveCount(7);

  const revealTimeline = page.getByRole("button", {
    name: "展开交互时间线",
  });
  await expect(revealTimeline).toBeVisible();
  await expect(page.getByText("埃及金字塔", { exact: true })).toHaveCount(0);

  await revealTimeline.click();

  await expect(page.getByText("埃及金字塔", { exact: true })).toBeVisible();
  await expect(revealTimeline).toHaveCount(0);
});

test("loads timeline prose on demand and exposes the exact event article", async ({ page }) => {
  await page.goto(`/human-history/timeline?event=${encodeURIComponent("农业革命")}`);

  const detailCard = page.locator(".paginated-card");
  await expect(detailCard).toBeVisible();
  await expect(detailCard.locator(".pc-title")).toHaveText("农业革命");
  await expect(detailCard.locator(".pc-page-body")).not.toBeEmpty();
  const icon = detailCard.locator("svg use").first();
  await expect
    .poll(() => icon.evaluate((use) => (use as SVGUseElement).getBBox().width))
    .toBeGreaterThan(0);

  const articleLink = page
    .locator('.tl-event[data-title="农业革命"]')
    .getByRole("link", { name: "查看详情页" });
  await expect(articleLink).toHaveAttribute(
    "href",
    `/human-history/events/${encodeURIComponent("农业革命")}`
  );

  await articleLink.click();
  await expect(page).toHaveURL(
    new RegExp(`/human-history/events/${encodeURIComponent("农业革命")}$`)
  );
  await expect(page.getByRole("heading", { level: 1 })).toContainText("农业革命");
});

test("opens a readable lecture from the timeline and restores focus on close", async ({ page }) => {
  await page.goto("/human-history/timeline");
  const event = page.locator('.tl-event[data-title="农业革命"]');
  const trigger = event.getByRole("button", { name: "深度阅读讲稿" });
  await trigger.press("Enter");

  const lecture = page.getByRole("dialog", { name: "深度阅读：农业革命" });
  await lecture.getByRole("button", { name: "分页阅读" }).click();
  await lecture.getByRole("button", { name: "下一页" }).click();
  await expect(lecture.getByRole("status")).toContainText("第 2 /");
  await page.keyboard.press("Escape");
  await expect(lecture).toBeHidden();
  await expect(trigger).toBeFocused();
});
