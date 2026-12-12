import { expect, test, type Locator } from "@playwright/test";
import { clickNoScriptLink } from "./fixtures/no-script-link";

async function expectReadable(locator: Locator) {
  await expect(locator).toBeVisible();
  // Playwright considers a box at zero opacity visible, including inside a motion wrapper.
  await expect
    .poll(() =>
      locator.evaluate((element) => {
        for (let node: Element | null = element; node; node = node.parentElement) {
          if (Number(getComputedStyle(node).opacity) === 0) return false;
        }
        return true;
      })
    )
    .toBe(true);
}

test.describe("reading subject visualizations without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  const demoSections = [
    {
      path: "/cosmology",
      readings: [
        ["黑洞", "/cosmology/knowledge-base/black-holes", "事件视界"],
        ["引力模拟", "/universe-physics/knowledge-base/经典物理--万有引力与开普勒定律", "合力"],
        ["宇宙距离阶梯", "/cosmology/knowledge-base/宇宙学观测--宇宙距离阶梯", "视差"],
      ],
    },
    {
      path: "/life-science",
      readings: [
        ["DNA 双螺旋", "/life-science/knowledge-base/人体--DNA与遗传", "配对"],
        ["蛋白质折叠", "/life-science/knowledge-base/分子生物学--蛋白质折叠", "氨基酸"],
        ["基因表达", "/life-science/knowledge-base/分子生物学--中心法则与基因表达", "核糖体"],
        ["生态系统能量流动", "/life-science/knowledge-base/生态学--食物网", "生产量"],
      ],
    },
  ] as const;

  for (const { path, readings } of demoSections) {
    test(`${path} shows a reading and article link for every demo`, async ({ page }) => {
      await page.goto(path);
      const demos = page.getByRole("region", { name: "互动演示" });
      for (const [name, href, keyword] of readings) {
        const item = demos
          .getByRole("listitem")
          .filter({ has: page.getByRole("link", { name, exact: true }) });
        const link = item.getByRole("link", { name, exact: true });
        await expect(link).toHaveAttribute("href", href);
        await expectReadable(item.getByText(keyword, { exact: false }));
      }
      await expect(demos.getByText("演示加载中…")).toBeHidden();
    });
  }

  test("the emotion wheel displays its intensities and an article", async ({ page }) => {
    await page.goto("/psychology");
    const wheel = page.getByRole("region", { name: "情绪轮" });
    const diagram = wheel.getByRole("img", { name: "普拉切克情绪轮" });
    await expectReadable(diagram.getByText("欣喜", { exact: true }));
    await expect(wheel.getByRole("link", { name: "阅读情绪理论" })).toHaveAttribute(
      "href",
      "/psychology/phenomena/emotion-theories"
    );
  });

  test("economic concept charts show the plotted values and their sources", async ({ page }) => {
    await page.goto("/economics/concepts/gdp");
    await expectReadable(page.getByRole("img", { name: "主要经济体 GDP 对比折线图" }));
    await expectReadable(page.getByRole("table", { name: /年名义 GDP/ }));
    await expect(page.getByRole("link", { name: "世界银行名义 GDP", exact: true })).toBeVisible();
    await page.goto("/economics/concepts/gini-coefficient");
    await expectReadable(page.getByRole("img", { name: /洛伦兹曲线图/ }));
    await expectReadable(page.getByText(/基尼系数等于曲线与平等虚线/));
  });

  test("the decision tree opens with a visible dilemma and both choices", async ({ page }) => {
    await page.goto("/philosophy/experiments");
    await expectReadable(page.getByText("电车正驶向五个人，你手边有一个拉杆。"));
    await expectReadable(page.getByRole("button", { name: /不拉杠杆/ }));
    await expectReadable(page.getByRole("button", { name: /^拉动杠杆/ }));
  });

  const experiments = [
    ["trolley-problem", "拉动杠杆"],
    ["platos-cave", "囚徒只能看到墙上的影子，以为那就是真实。"],
    ["chinese-room", "不懂中文的人"],
    ["experience-machine", "在体验机器中的时间"],
    ["veil-of-ignorance", "你站在「无知之幕」背后"],
    ["ship-of-theseus", "原始木板"],
    ["buridans-ass", "让驴做决定"],
  ] as const;

  for (const [slug, opening] of experiments) {
    test(`${slug} shows its opening scene and links back to the article`, async ({ page }) => {
      await page.goto(`/philosophy/experiments/${slug}/interactive`);
      await expectReadable(page.getByText(opening, { exact: slug !== "veil-of-ignorance" }));
      const back = page.getByRole("link", { name: /返回实验详情/ });
      const article = slug === "buridans-ass" ? "buridans-donkey" : slug;
      await expect(back).toHaveAttribute("href", `/philosophy/experiments/${article}`);
      if (slug === "buridans-ass") {
        await clickNoScriptLink(back);
        await expect(page.getByRole("heading", { level: 1, name: "布里丹之驴" })).toBeVisible();
      }
    });
  }

  test("psychology catalogs and the signal detection lab include their models", async ({
    page,
  }) => {
    await page.goto("/psychology/phenomena");
    await expectReadable(page.getByRole("img", { name: "艾宾浩斯遗忘曲线与间隔重复效果" }));
    await expectReadable(page.getByText("确定救活 200 人。", { exact: true }));
    await page.goto("/psychology/experiments");
    await expectReadable(page.getByRole("heading", { name: "Stroop 效应测试", exact: true }));
    await expectReadable(page.getByText("忽略文字含义，点击正确的墨水颜色", { exact: true }));
    await page.goto("/psychology/signal-detection-lab");
    await expectReadable(page.getByRole("heading", { name: "报「有」之后，信号真的在吗？" }));
    await expectReadable(page.getByRole("status").filter({ hasText: "确实出现了信号" }));
  });
});

test("the demo still loads when a reader selects its tab", async ({ page }) => {
  await page.goto("/life-science");
  const demos = page.getByRole("region", { name: "互动演示" });
  await demos.getByRole("tab", { name: "蛋白质折叠" }).click();
  await expect(demos.getByRole("tabpanel", { name: "蛋白质折叠" })).toBeVisible();
  await expect(demos.getByLabel("蛋白质折叠过程交互式可视化")).toBeVisible();
});

test("hydrated economic simulators retain their component styles when loaded on demand", async ({
  page,
}) => {
  await page.goto("/economics/simulations?sim=game-theory");
  const cell = page.locator(".game-cell").first();
  const rem = await page
    .locator("html")
    .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  await expect(cell).toHaveCSS("padding-left", `${rem}px`);
  await cell.click();
  await expect(cell).toHaveAttribute("aria-pressed", "true");

  await page.goto("/economics/simulations?sim=auction");
  await page.getByRole("button", { name: "密封", exact: true }).click();
  await page.getByRole("button", { name: "开始拍卖" }).click();
  const result = page.getByRole("status").filter({ hasText: "拍卖结果" });
  await expect(result).toHaveCSS("margin-top", `${2 * rem}px`);
  await expect(result).toHaveCSS("border-left-width", "3px");
});
