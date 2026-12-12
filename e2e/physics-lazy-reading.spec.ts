import { expect, test } from "@playwright/test";
import { getTierExperiment, getExperimentHref } from "../subjects/physics/lib/experiments";
import { getSectionConfig, getSectionRoute } from "../subjects/physics/lib/section";
import {
  PHYSICS_TIER_CARDS,
  PHYSICS_TIER_EXCERPTS,
} from "../app/universe-physics/physics/_shell/tier-cards";
import {
  UNIVERSE_TIER_CARDS,
  UNIVERSE_TIER_EXCERPTS,
} from "../app/universe-physics/universe/_shell/tier-cards";
import { clickNoScriptLink } from "./fixtures/no-script-link";

test.use({
  javaScriptEnabled: false,
  trace: { mode: "retain-on-failure", snapshots: false },
});

for (const [section, view] of [
  ["universe", "3d"],
  ["universe", "handwritten"],
  ["physics", "handwritten"],
] as const) {
  test(`reads each ${section} ${view} tier and follows its native links`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const { tierOrder, defaultTier } = getSectionConfig(section);
    await page.goto(getSectionRoute(section, defaultTier, view));

    for (const [index, tier] of tierOrder.entries()) {
      const path = getSectionRoute(section, tier, view);
      const card = (section === "universe" ? UNIVERSE_TIER_CARDS : PHYSICS_TIER_CARDS)[tier]!;
      const excerpt = (section === "universe" ? UNIVERSE_TIER_EXCERPTS : PHYSICS_TIER_EXCERPTS)[
        tier
      ]!;
      const article = page.locator(`article[data-tier-reading="${tier}"]`);
      await expect(page).toHaveURL((url) => url.pathname === path);
      await expect(article.locator("h1")).toHaveText(card.name.primary);
      await expect(article.locator("h1")).toBeInViewport();
      await expect(page.locator(".physics-tier-interactive")).toBeHidden();

      const paragraph = article.locator("h2 + p").first();
      await expect(paragraph).toHaveText(excerpt.opening.body[0]!);
      await expect(paragraph).toBeVisible();
      expect(await paragraph.evaluate((el) => el.checkVisibility({ opacityProperty: true }))).toBe(
        true
      );
      await expect(article.locator("dd")).toContainText(card.dataCards[0]!.value);

      const experiment = getTierExperiment(tier);
      if (experiment) {
        await expect(article.getByRole("link", { name: experiment.title })).toHaveAttribute(
          "href",
          getExperimentHref(experiment.id)
        );
      }
      const next = tierOrder[index + 1];
      if (next) {
        const nextPath = getSectionRoute(section, next, view);
        await clickNoScriptLink(article.locator(`nav a[href="${nextPath}"]`));
      } else {
        const reading = article.locator("a[href*='/knowledge-base/']").first();
        const title = await reading.innerText();
        await clickNoScriptLink(reading);
        await expect(
          page.getByRole("heading", { level: 1, name: title, exact: true })
        ).toBeVisible();
      }
    }
  });
}
