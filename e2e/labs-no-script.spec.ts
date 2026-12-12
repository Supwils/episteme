import { expect, test, type Page } from "@playwright/test";
import { clickNoScriptLink } from "./fixtures/no-script-link";

test.use({
  javaScriptEnabled: false,
  trace: { mode: "retain-on-failure", snapshots: false },
});

async function openLab(page: Page, label: string) {
  await page.goto("/labs");
  await clickNoScriptLink(page.getByRole("main").getByRole("link", { name: label, exact: true }));
}

test("opens a selected physics experiment with its reading link", async ({ page }) => {
  await openLab(page, "伽利略斜面实验");
  await expect(page).toHaveURL(/\/experiments\?experiment=galileos-ramp$/);
  await expect(page.getByRole("heading", { name: "伽利略斜面实验", exact: true })).toBeVisible();
  await expect(page.getByText(/用实心球纯滚动模型/)).toBeVisible();
  await expect(page.getByRole("link", { name: "延伸阅读 · 牛顿三大定律" })).toBeVisible();
  await clickNoScriptLink(page.getByRole("link", { name: "返回实验列表" }));
  await expect(page.getByRole("list", { name: "实验列表" })).toBeVisible();
});

test("switches economics simulations using ordinary links", async ({ page }) => {
  await openLab(page, "通胀计算器");
  await expect(page.getByRole("heading", { name: "通胀计算器", exact: true })).toBeVisible();
  const summary = page.getByRole("tabpanel", { name: "通胀计算器" }).locator("noscript p");
  await expect(summary).toBeVisible();
  await expect(summary).toHaveText("用美国年度 CPI 换算不同时点的购买力。");
  await expect(page.getByRole("link", { name: "延伸阅读 · 通货膨胀" })).toBeVisible();
  await page.goto("/economics/simulations?sim=inflation-calculator&from=article");
  const index = page.getByRole("navigation", { name: "经济学模拟" });
  await clickNoScriptLink(index.getByRole("link", { name: "收益率曲线", exact: true }));
  await expect(page).toHaveURL(/\/simulations\?sim=yield-curve&from=article$/);
  await expect(page.getByRole("heading", { name: "收益率曲线", exact: true })).toBeVisible();
  await expect(index.getByRole("link", { name: "收益率曲线" })).toHaveAttribute(
    "aria-current",
    "page"
  );
});

test("follows a historical branch and keeps its evidence visible", async ({ page }) => {
  await openLab(page, "如果欧洲的机械印刷晚一步普及");
  await expect(page.getByRole("heading", { name: "史实与来源", exact: true })).toBeVisible();
  const branch = page.getByRole("navigation", { name: "推演分支" }).getByRole("link").first();
  await clickNoScriptLink(branch);
  await expect(page).toHaveURL(/\?sim=printing-never&branch=/);
  await expect(page.getByRole("heading", { name: /假设推演/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "推演在哪一步最不确定？" })).toBeVisible();
});

test("lands at the probability fragment and reads an example", async ({ page }) => {
  await openLab(page, "概率抽样实验");
  await expect(page).toHaveURL(/\/probability#probability-sampling$/);
  const target = page.locator(":target");
  await expect(target).toHaveAttribute("id", "probability-sampling");
  await expect(target).toBeInViewport();
  await expect(target.getByRole("heading", { name: "试多少次，频率才接近概率？" })).toBeVisible();
  await expect(target.getByText(/累计频率为 60%/)).toBeVisible();
});
