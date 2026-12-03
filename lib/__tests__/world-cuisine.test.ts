import { statSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AtlasPhoto } from "@/components/world-cuisine/AtlasPhoto";
import { groupBacklinks } from "@/lib/backlinks";
import { ogCard } from "@/lib/og/card";
import { CUISINE_PHOTOS } from "@/content/world-cuisine/photos";
import { CUISINE_RECIPES } from "@/content/world-cuisine/recipes";
import {
  COMPACT_IMAGE_BUDGET_BYTES,
  COMPACT_WIDTHS,
  loadImageManifest,
  loadImageRights,
  PUBLIC_IMAGES_DIR,
  RESPONSIVE_WIDTHS,
  SINGLE_IMAGE_BUDGET_BYTES,
} from "@/lib/image-rights";
import { searchEverything } from "@/lib/search/server";
import { cuisineGuides } from "@/lib/world-cuisine-guides";
import { describe, expect, it } from "vitest";
import {
  CUISINES,
  DISHES,
  REGIONS,
  cuisineHref,
  dishHref,
  getCuisine,
  getDish,
  getDishesForCuisine,
  getRegion,
  regionHref,
} from "@/lib/world-cuisine";

describe("world cuisine atlas", () => {
  it("resolves every distinct canonical route and rejects unknown slugs", () => {
    const routes = [
      ...REGIONS.map((region) => regionHref(region.slug)),
      ...CUISINES.map((cuisine) => cuisineHref(cuisine.slug)),
      ...DISHES.map((dish) => dishHref(dish.slug)),
    ];
    expect(new Set(routes).size).toBe(routes.length);
    for (const dish of DISHES) {
      expect(getDish(dish.slug)).toBe(dish);
      expect(getCuisine(dish.cuisine)).toBeDefined();
      expect(dish.description).toMatch(/\p{Script=Han}/u);
    }
    expect(getRegion("missing")).toBeUndefined();
    expect(getCuisine("__proto__")).toBeUndefined();
    expect(getDish("../mapo-tofu")).toBeUndefined();
  });

  it("covers each advertised cuisine and gives China more than 200 individual dishes", () => {
    for (const region of REGIONS) {
      expect(CUISINES.some((cuisine) => cuisine.region === region.slug)).toBe(true);
    }
    for (const cuisine of CUISINES) {
      const groups = getDishesForCuisine(cuisine.slug);
      expect(groups.length).toBeGreaterThan(0);
      expect(new Set(groups.map((group) => group.slug)).size).toBe(groups.length);
      expect(groups.every((group) => group.dishes.length > 0)).toBe(true);
    }
    const china = getDishesForCuisine("china");
    expect(china.length).toBeGreaterThanOrEqual(12);
    expect(china.flatMap((group) => group.dishes).length).toBeGreaterThan(200);
  });
});

describe("atlas publishing", () => {
  it("labels the atlas in its cross-subject backlinks and social cards", () => {
    const { crossDomain } = groupBacklinks("/chemistry/reactions/fermentation");
    const group = crossDomain.find(({ domain }) => domain === "world-cuisine");
    expect(group?.label).toBe("世界饮食");
    expect(group?.links.some(({ url }) => url.includes("/world-cuisine/guides/"))).toBe(true);
    expect(ogCard(new URLSearchParams({ section: "world-cuisine" })).sectionLabel).toBe("世界饮食");
  });

  it("keeps guide and recipe links connected to real content", () => {
    const guideSlugs = new Set(cuisineGuides.getSlugs());
    for (const cuisine of CUISINES) {
      for (const slug of cuisine.guides ?? []) expect(guideSlugs.has(slug), slug).toBe(true);
    }
    for (const [slug, recipe] of Object.entries(CUISINE_RECIPES)) {
      expect(getDish(slug), slug).toBeDefined();
      expect(recipe.ingredients.length, slug).toBeGreaterThan(1);
      expect(recipe.steps.length, slug).toBeGreaterThan(1);
    }
    for (const slug of guideSlugs) {
      const guide = cuisineGuides.getBySlug(slug)!;
      const links = [
        ...guide.content.matchAll(
          /\]\(\/world-cuisine\/(dishes|cuisines|regions|guides)\/([a-z0-9-]+)(?:#([a-z0-9-]+))?\)/g
        ),
      ];
      for (const [, kind, target = "", anchor] of links) {
        if (kind === "guides") expect(guideSlugs.has(target), target).toBe(true);
        if (kind === "regions") expect(getRegion(target), target).toBeDefined();
        if (kind === "cuisines") {
          expect(getCuisine(target), target).toBeDefined();
          if (anchor)
            expect(
              getDishesForCuisine(target).some((group) => group.slug === anchor),
              target
            ).toBe(true);
        }
        if (kind === "dishes") {
          expect(getDish(target), target).toBeDefined();
          if (anchor === "recipe-heading") expect(CUISINE_RECIPES[target], target).toBeDefined();
        }
      }
    }
  });

  it("ships correctly registered responsive illustrations", () => {
    const manifest = loadImageManifest();
    const photos = Object.values(CUISINE_PHOTOS);
    expect(new Set(photos.map(({ id }) => id)).size).toBe(photos.length);
    for (const subject of Object.keys(CUISINE_PHOTOS)) {
      expect(
        subject === "atlas" ||
          getDish(subject) !== undefined ||
          cuisineGuides.getBySlug(subject) !== null,
        subject
      ).toBe(true);
    }
    for (const { id, alt } of photos) {
      expect(alt.length, id).toBeGreaterThan(5);
      const rights = loadImageRights(id);
      const asset = manifest[id];
      expect(rights?.license, id).toBe("own");
      expect(asset?.title, id).toBe(rights?.title);
      const widths = rights?.profile === "compact" ? COMPACT_WIDTHS : RESPONSIVE_WIDTHS;
      const budget =
        rights?.profile === "compact" ? COMPACT_IMAGE_BUDGET_BYTES : SINGLE_IMAGE_BUDGET_BYTES;
      expect(
        asset?.variants.map((variant) => variant.width),
        id
      ).toEqual(widths.filter((width) => width <= asset!.width));
      for (const variant of asset!.variants) {
        const output = join(PUBLIC_IMAGES_DIR, variant.file);
        expect(statSync(output).size, output).toBe(variant.bytes);
        expect(variant.bytes).toBeLessThanOrEqual(budget);
      }
    }
  });

  it("renders a lazy responsive dish thumbnail", () => {
    const dish = renderToStaticMarkup(
      createElement(AtlasPhoto, { subject: "peking-duck", thumbnail: true })
    );
    expect(dish).toContain("/images/cuisine-peking-duck-320.webp 320w");
    expect(dish).toContain('loading="lazy"');
    expect(dish).toMatch(/<figcaption[^>]*>AI 生成示意图<\/figcaption>/);
  });

  it.each([
    ["北京烤鸭为什么要分挂炉和焖炉", "/world-cuisine/guides/peking-duck-two-ovens"],
    ["麻婆豆腐", "/world-cuisine/dishes/mapo-tofu"],
    ["Chawanmushi", "/world-cuisine/dishes/chawanmushi"],
    ["Sopa de lima", "/world-cuisine/dishes/sopa-de-lima"],
    ["米其林", "/world-cuisine/guides/michelin-guide-and-beyond"],
  ])("finds %s through the generated search engine", async (query, path) => {
    const result = await searchEverything(query, "world-cuisine");
    expect(result.titleResults.some((match) => match.url === path)).toBe(true);
  });
});
