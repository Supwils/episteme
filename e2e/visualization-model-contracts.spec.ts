import { expect, test, type Locator } from "@playwright/test";
import { createHash } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";

test("uniform distribution keeps a valid interval when the lower bound passes the old upper bound", async ({
  page,
}) => {
  await page.goto("/mathematics/distributions");
  await page.getByRole("button", { name: "均匀分布", exact: true }).click();
  const lower = page.getByRole("slider", { name: "a", exact: true });
  await lower.focus();
  await lower.press("End");
  await expect(lower).toHaveValue("4");
  await expect(page.getByRole("slider", { name: "b", exact: true })).toHaveValue("4.1");
  await expect(page.getByText("4.050", { exact: true })).toBeVisible();
  await expect(page.locator('svg path[d*="NaN"], svg path[d*="Infinity"]')).toHaveCount(0);
});

test("bubble-sort demonstration has a linear best case on already sorted bars", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Math.random = () => 0.999999;
  });
  await page.goto("/computer-science/algorithms/sorting-algorithms");
  const bubbleSort = page.getByRole("group", { name: "排序算法" }).getByRole("button", {
    name: "冒泡排序",
    exact: true,
  });
  await bubbleSort.click();
  await expect(bubbleSort).toHaveAttribute("aria-pressed", "true");
  const bars = page.getByRole("img", { name: /冒泡排序过程/ });
  const count = await bars.locator(":scope > div").count();
  const figure = page.locator("figure").filter({ has: bars });
  await figure.getByRole("button", { name: "快", exact: true }).click();
  await figure.getByRole("button", { name: "播放", exact: true }).click();
  await expect(bars).toHaveAttribute("aria-label", new RegExp(`当前第 ${count} / ${count} 步`));
  await expect(figure.getByText(`比较 ${count - 1}`, { exact: true })).toBeVisible();
});

async function canvasFingerprint(canvas: Locator): Promise<string> {
  const image = await canvas.evaluate(async (element) => {
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
    );
    return (element as HTMLCanvasElement).toDataURL();
  });
  return createHash("sha256").update(image).digest("hex");
}

async function settledCanvas(canvas: Locator): Promise<string> {
  let previous = "";
  let stableSamples = 0;
  await expect
    .poll(
      async () => {
        const current = await canvasFingerprint(canvas);
        stableSamples = current === previous ? stableSamples + 1 : 0;
        previous = current;
        return stableSamples;
      },
      { intervals: [100, 100, 100] }
    )
    .toBeGreaterThanOrEqual(2);
  return previous;
}

test("cross-domain edge filtering survives a graph layout rebuild", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/knowledge-graph?level=2&layout=force");
  const canvas = page.getByRole("img", { name: /知识图谱，当前筛选包含/ });
  await expect(canvas).toBeVisible();
  await expect(page.getByText("正在计算力导向布局…")).toBeHidden();
  const enable = page.getByRole("button", { name: "只看跨学科连接" });
  if (!(await enable.isVisible()))
    await page.getByRole("button", { name: "筛选", exact: true }).click();
  await enable.click();
  await page.getByRole("button", { name: "阶段", exact: true }).click();
  await expect(page).toHaveURL(/layout=cognitive/);
  await expect(page.getByText("正在计算力导向布局…")).toBeHidden();
  await page.evaluate(() => document.fonts.ready);
  const disable = page.getByRole("button", { name: "显示全部连接" });
  await expect(disable).toHaveAttribute("aria-pressed", "true");
  const filtered = await settledCanvas(canvas);
  await disable.click();
  expect(await settledCanvas(canvas)).not.toBe(filtered);
  await page.getByRole("button", { name: "只看跨学科连接" }).click();
  expect(await settledCanvas(canvas)).toBe(filtered);
});

for (const theme of ["dark", "light"] as const) {
  for (const kind of ["distribution", "sorting"] as const) {
    test(`${kind} controls remain readable in the ${theme} theme`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce", colorScheme: theme });
      await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
      await page.goto(
        kind === "distribution"
          ? "/mathematics/distributions"
          : "/computer-science/algorithms/sorting-algorithms"
      );
      await expect(page.locator("html")).toHaveClass(new RegExp(`\\b${theme}\\b`));
      await page.evaluate(() => document.fonts.ready);
      const states =
        kind === "distribution" ? ["正态分布", "均匀分布", "指数分布", "二项分布"] : ["快速排序"];
      for (const state of states) {
        if (kind === "distribution")
          await page.getByRole("button", { name: state, exact: true }).click();
        const result = await new AxeBuilder({ page })
          .include(kind === "distribution" ? ".distribution-explorer" : ".sorting-visualizer")
          .withTags(["wcag2a", "wcag2aa"])
          .analyze();
        expect(
          result.violations.filter((violation) =>
            ["serious", "critical"].includes(violation.impact ?? "")
          ),
          state
        ).toEqual([]);
      }
    });
  }
}
