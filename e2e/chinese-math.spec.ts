import { expect, test, type Page } from "@playwright/test";

const errors = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const messages: string[] = [];
  errors.set(page, messages);
  page.on("pageerror", (error) => messages.push(error.message));
});
test.afterEach(({ page }) => expect(errors.get(page)).toEqual([]));

async function expectChineseCases(page: Page) {
  await page.goto("/mathematics/mathematicians/turing");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  const halt = page.getByRole("math", { name: /^H\(P, x\) = \\begin\{cases\}/ });
  const diagonal = page.getByRole("math", { name: /^D\(P\) = \\begin\{cases\}/ });
  for (const [formula, branches] of [
    [halt, ["如果程序", "否则"]],
    [diagonal, ["loop forever", "halt"]],
  ] as const) {
    const rows = formula.locator(".katex-html");
    for (const branch of branches) await expect(rows).toContainText(branch);
    await expect(formula.locator(".katex-error")).toHaveCount(0);
    expect(
      await formula.evaluate((element) => element.getBoundingClientRect().right)
    ).toBeLessThanOrEqual(320);
  }
  await expect
    .poll(() => halt.evaluate((el) => el.scrollWidth - el.clientWidth))
    .toBeGreaterThan(1);
  await expect(halt).toHaveAttribute("tabindex", "0");
  await halt.scrollIntoViewIfNeeded();
  await halt.focus();
  await expect(halt).toBeFocused();
  await page.keyboard.press("ArrowRight", { delay: 120 });
  await expect.poll(() => halt.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await halt.evaluate((element) => {
    element.scrollLeft = 0;
  });
  return halt;
}

async function expectChineseInlineFormula(page: Page) {
  await page.goto("/economics/knowledge-base/central-banking-monetary-transmission");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  const formula = page.getByRole("math", { name: /^\\text\{央行政策利率\}/ });
  const visible = formula.locator(".katex-html");
  await expect(visible).toContainText("央行政策利率");
  await expect(visible).toContainText("总需求与通胀");
  await expect(formula.locator(".katex-error")).toHaveCount(0);
  expect(await formula.evaluate((el) => el.getBoundingClientRect().right)).toBeLessThanOrEqual(320);
}

for (const theme of ["dark", "light"]) {
  test(`${theme}: renders Chinese inline math and scrolls wide cases on a narrow screen`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
    const formula = await expectChineseCases(page);
    await formula.screenshot({ path: testInfo.outputPath(`chinese-formula-${theme}.png`) });
    await expectChineseInlineFormula(page);
  });
}

test("keeps real dollar prices literal", async ({ page }) => {
  await page.goto("/economics/knowledge-base/market-microstructure");
  const quote = page.locator(".md-p").filter({ hasText: "一只股票的当前报价" });
  await expect(quote).toContainText("$99.98/$100.02（买价$99.98，卖价$100.02）");
  await expect(quote.locator('[role="math"]')).toHaveCount(0);
});

test("renders published Chinese subscripts as mathematics", async ({ page }) => {
  await page.goto("/mathematics/mathematicians/archimedes");
  for (const tex of [String.raw`\rho_{流体}`, "V_{排开}"]) {
    const formula = page.getByRole("math", { name: tex, exact: true });
    await expect(formula.locator(".katex-html")).toBeAttached();
    await expect(formula.locator(".katex-error")).toHaveCount(0);
  }
});

test("renders physics formulas without showing the MathML duplicate", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/universe-physics/knowledge-base/经典物理--lagrangian-hamiltonian-mechanics");
  const formula = page.locator(".md-prose .katex").first();
  await expect(formula.locator(".katex-html")).toBeVisible();
  await expect
    .poll(() =>
      formula.locator(".katex-mathml").evaluate((element) => {
        const { width, height } = element.getBoundingClientRect();
        return Math.max(width, height);
      })
    )
    .toBeLessThanOrEqual(1);
});

test("serves readable Chinese formula snippets from the generated search corpus", async ({
  page,
  request,
}) => {
  const response = await request.get("/api/search", { params: { q: "央行政策利率" } });
  expect(response.status()).toBe(200);
  const { hits } = await response.json();
  const hit = hits.find(
    (item: { url: string }) =>
      item.url === "/economics/knowledge-base/central-banking-monetary-transmission"
  );
  expect(hit?.snippet).toContain("央行政策利率 → 银行间拆借利率");
  expect(hit?.snippet).not.toMatch(/[\\$]/);
  await page.goto(`/search?q=${encodeURIComponent("央行政策利率")}`);
  const result = page.getByTestId("body-results").getByRole("link", { name: /央行与货币政策传导/ });
  await expect(result.locator("..").locator("p")).toContainText("央行政策利率 → 银行间拆借利率");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("renders Chinese inline math and keeps wide cases keyboard-scrollable", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await expectChineseCases(page);
    await expectChineseInlineFormula(page);
  });
});
