import { expect, test } from "@playwright/test";

const questions = [
  ["硬币会记住上次的结果吗？", "连续五次正面，究竟告诉了我们什么"],
  ["为什么更相信支持自己的证据？", "心理机制"],
  ["知道自己不知道，有什么用？", "3. 「我知道我什么都不知道」"],
] as const;

for (const [question, section] of questions) {
  test(`opens the answer to ${question} at its section`, async ({ page }) => {
    await page.goto("/");
    const questionsNav = page.getByRole("navigation", { name: "从一个问题开始" });
    await questionsNav.getByRole("link", { name: question, exact: true }).click();
    const heading = page.getByRole("heading", { name: section });
    await expect(heading).toBeInViewport({ ratio: 1 });
    await expect
      .poll(() =>
        heading.evaluate((element) => {
          const header = document.querySelector("header");
          return (
            element.getBoundingClientRect().top >= (header?.getBoundingClientRect().bottom ?? 0)
          );
        })
      )
      .toBe(true);

    await page.goBack();
    await expect(questionsNav).toBeInViewport();
  });
}
