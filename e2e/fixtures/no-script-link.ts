import { expect, type Locator } from "@playwright/test";

export async function clickNoScriptLink(link: Locator) {
  await expect(link).toBeVisible();
  await link.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  // Chrome suspends page timers with JS disabled. If Playwright clicks during a
  // CSS entrance, its actionability retry can stall on its in-page 20 ms timer.
  // Poll from the runner, then retain all of the native click's checks.
  let previous = "";
  await expect
    .poll(
      async () => {
        const bounds = await link.evaluate((el) => {
          const rect = el.getBoundingClientRect();
          const x = rect.left + rect.width / 2;
          const y =
            Math.max(0, rect.top) +
            (Math.min(innerHeight, rect.bottom) - Math.max(0, rect.top)) / 2;
          return el.contains(document.elementFromPoint(x, y)) &&
            getComputedStyle(el).opacity === "1"
            ? [rect.x, rect.y, rect.width, rect.height].join(",")
            : "";
        });
        const stable = bounds !== "" && bounds === previous;
        previous = bounds;
        return stable;
      },
      { message: "The visible link must settle under the pointer" }
    )
    .toBe(true);
  await link.click();
}
