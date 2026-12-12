import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import Home from "../page";
import Region, { generateMetadata as regionMetadata } from "../regions/[slug]/page";
import Cuisine, { generateMetadata as cuisineMetadata } from "../cuisines/[slug]/page";
import Dish, { generateMetadata as dishMetadata } from "../dishes/[slug]/page";
import Guides from "../guides/page";
import Guide, { generateMetadata as guideMetadata } from "../guides/[slug]/page";

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

vi.mock("@/components/article/OfflineArticle", () => ({
  OfflineArticle: ({ url }: { url: string }) => <span data-offline-article={url} />,
}));

describe("world cuisine App Router pages", () => {
  it.each([
    ["regions", "east-asia", regionMetadata],
    ["cuisines", "china", cuisineMetadata],
    ["dishes", "mapo-tofu", dishMetadata],
    ["guides", "michelin-guide-and-beyond", guideMetadata],
  ])("publishes the canonical path for /%s/%s", async (section, slug, generateMetadata) => {
    const metadata = await generateMetadata(params(slug));
    expect(metadata.alternates?.canonical).toBe(`/world-cuisine/${section}/${slug}`);
  });

  it("renders a reader path from the atlas through a region and local group to a recipe", async () => {
    const root = renderToStaticMarkup(<Home />);
    const region = renderToStaticMarkup(await Region(params("east-asia")));
    const cuisine = renderToStaticMarkup(await Cuisine(params("china")));
    const dish = renderToStaticMarkup(await Dish(params("mapo-tofu")));

    expect(root).toContain('href="/world-cuisine/regions/east-asia"');
    expect(root).toContain('name="domain" value="world-cuisine"');
    expect(root).toContain("cuisine-atlas-1280.webp");
    expect(region).toContain('href="/world-cuisine/cuisines/china"');
    expect(cuisine).toContain('id="sichuan"');
    expect(cuisine).toContain('href="/world-cuisine/dishes/mapo-tofu"');
    expect(dish).toContain('id="recipe-heading"');
    expect(dish).toContain('data-offline-article="/world-cuisine/dishes/mapo-tofu"');
    expect(dish).toContain('href="/world-cuisine/cuisines/china#sichuan"');
    expect(dish).toContain("/images/cuisine-mapo-tofu-320.webp 320w");
    expect(dish).toContain("/images/cuisine-mapo-tofu-640.webp 640w");
  });

  it("renders the guide directory, institution article, and navigation back to the index", async () => {
    const guides = renderToStaticMarkup(<Guides />);
    const guide = renderToStaticMarkup(await Guide(params("michelin-guide-and-beyond")));

    expect(guides).toContain('id="food-systems"');
    expect(guides).toContain('href="/world-cuisine/guides/michelin-guide-and-beyond"');
    expect(guide).toContain("Mindful Voices");
    expect(guide).toContain("cuisine-michelin-systems-1280.webp");
    expect(guide).toContain('href="/world-cuisine/guides"');
  });

  it.each([
    ["china", "cantonese-dim-sum-and-teahouses", "turnip-cake", "cantonese-siu-mai"],
    [
      "china",
      "jianshui-steam-pot-chicken-and-condensation",
      "yunnan-steam-pot-chicken",
      "yunnan-steam-pot-chicken",
    ],
    [
      "china",
      "wuhan-hot-dry-noodles-and-sesame-paste",
      "wuhan-hot-dry-noodles",
      "wuhan-hot-dry-noodles",
    ],
    [
      "china",
      "tianjin-jianbing-and-breakfast-stalls",
      "tianjin-jianbing-guozi",
      "tianjin-jianbing-guozi",
    ],
    [
      "china",
      "lanzhou-beef-noodles-and-the-counter",
      "lanzhou-beef-noodles",
      "lanzhou-beef-noodles",
    ],
    ["china", "yangzhou-tofu-and-knife-work", "dazhu-gansi", "wensi-tofu"],
    [
      "china",
      "minnan-and-taiwan-oyster-fritters",
      "taiwan-oyster-omelette",
      "taiwan-oyster-omelette",
    ],
    [
      "china",
      "shunde-double-skin-milk-and-steaming",
      "shunde-double-skin-milk",
      "shunde-double-skin-milk",
    ],
    [
      "china",
      "hunan-chopped-chili-fish-head-and-steam",
      "hunan-chopped-chili-fish-head",
      "hunan-chopped-chili-fish-head",
    ],
    ["japan", "osaka-and-hiroshima-okonomiyaki", "osaka-okonomiyaki", "hiroshima-okonomiyaki"],
    ["japan", "osaka-kitsune-udon-and-dashi", "kansai-kitsune-udon", "kansai-kitsune-udon"],
    ["mongolia", "mongolian-aaruul-and-milk-tea", "mongolian-milk-tea", "mongolian-aaruul"],
    ["sri-lanka", "sri-lankan-rice-and-coconut", "sri-lanka-kiribath", "string-hoppers"],
    ["philippines", "philippine-adobo-and-vinegar", "filipino-adobo", "filipino-adobong-puti"],
    ["egypt", "egyptian-koshari-and-the-counter", "egyptian-koshari", "egyptian-taameya"],
    ["france", "nice-socca-and-copper-pans", "socca", "socca"],
    ["britain-ireland", "cornish-pasty-crimping-and-pgi", "cornish-pasty", "cornish-pasty"],
    ["central-europe", "ukrainian-borscht-at-the-table", "ukrainian-borscht", "ukrainian-borscht"],
    ["italy", "roman-cacio-e-pepe-and-pasta-water", "cacio-e-pepe", "cacio-e-pepe"],
    ["canada", "quebec-poutine-and-cheese-curds", "quebec-poutine", "quebec-poutine"],
    ["caribbean", "trinidad-doubles-and-breakfast-stalls", "trinidad-doubles", "trinidad-aloo-pie"],
    ["turkiye", "flatbreads-of-anatolia-and-caucasus", "turkish-gozleme", "turkish-gozleme"],
  ])(
    "links the illustrated %s guide to its home recipe",
    async (cuisineId, guideId, dishId, imageId) => {
      const guideUrl = `/world-cuisine/guides/${guideId}`;
      const recipeUrl = `/world-cuisine/dishes/${dishId}#recipe-heading`;
      const cuisine = renderToStaticMarkup(await Cuisine(params(cuisineId)));
      const directory = renderToStaticMarkup(<Guides />);
      const guide = renderToStaticMarkup(await Guide(params(guideId)));
      const recipe = renderToStaticMarkup(await Dish(params(dishId)));

      expect(cuisine).toContain(`href="${guideUrl}"`);
      expect(directory).toContain(`href="${recipeUrl}"`);
      expect(guide).toContain(`href="${recipeUrl}"`);
      expect(guide).toContain(`/images/cuisine-${imageId}-320.webp 320w`);
      expect(recipe).toContain('id="recipe-heading"');
      expect(recipe).toContain(`/images/cuisine-${dishId}-320.webp 320w`);
    }
  );

  it("shows the Bahia stall guide in the food systems section and the Brazilian directory", async () => {
    const path = "/world-cuisine/guides/bahia-acaraje-and-street-stalls";
    const directory = renderToStaticMarkup(<Guides />);
    const cuisine = renderToStaticMarkup(await Cuisine(params("brazil")));
    const guide = renderToStaticMarkup(await Guide(params("bahia-acaraje-and-street-stalls")));

    expect(directory.split('id="food-systems"')[1]?.split('id="home-recipes"')[0]).toContain(path);
    expect(cuisine).toContain(`href="${path}"`);
    expect(guide).toContain("/images/cuisine-acaraje-320.webp 320w");
    expect(guide).toContain('href="/world-cuisine/dishes/bahia-abara"');
  });

  it("links the Javanese tempe guide to the two pictured preparations", async () => {
    const path = "/world-cuisine/guides/javanese-tempe-and-frying";
    const cuisine = renderToStaticMarkup(await Cuisine(params("indonesia")));
    const guide = renderToStaticMarkup(await Guide(params("javanese-tempe-and-frying")));

    expect(cuisine).toContain(`href="${path}"`);
    expect(guide).toContain('href="/world-cuisine/dishes/tempe-mendoan"');
    expect(guide).toContain('href="/world-cuisine/dishes/banyumas-keripik-tempe"');
    expect(guide).toContain("/images/cuisine-banyumas-keripik-tempe-320.webp 320w");
    expect(guide).toContain("/images/story-tempe-soybean-cross-section-320.webp 320w");
  });

  it("shows the Côte d’Ivoire dishes and the illustrated attiéké guide", async () => {
    const path = "/world-cuisine/guides/ivorian-attieke-from-lagoons";
    const cuisine = renderToStaticMarkup(await Cuisine(params("west-africa")));
    const guide = renderToStaticMarkup(await Guide(params("ivorian-attieke-from-lagoons")));

    expect(cuisine).toContain('id="cote-divoire"');
    expect(cuisine).toContain(`href="${path}"`);
    expect(guide).toContain('href="/world-cuisine/dishes/ivoirian-garba"');
    expect(guide).toContain("/images/cuisine-ivoirian-garba-v2-320.webp 320w");
    expect(guide).toContain("/images/story-attieke-grain-texture-320.webp 320w");
  });

  it("links the other two Trinidad stand dishes to their own pictures", async () => {
    const guide = renderToStaticMarkup(
      await Guide(params("trinidad-doubles-and-breakfast-stalls"))
    );

    for (const dishId of ["trinidad-aloo-pie", "trinidad-pholourie"]) {
      const dish = renderToStaticMarkup(await Dish(params(dishId)));
      expect(guide).toContain(`href="/world-cuisine/dishes/${dishId}"`);
      expect(dish).toContain(`/images/cuisine-${dishId}-320.webp 320w`);
    }
  });

  it.each([
    ["nice-socca-and-copper-pans", "pan-bagnat", "story-socca-pan-and-spatula"],
    ["cornish-pasty-crimping-and-pgi", "hidalgo-pastes", "story-pasty-side-crimp"],
    ["ukrainian-borscht-at-the-table", "ukrainian-pampushky", "story-borscht-prep-stages"],
    ["shunde-double-skin-milk-and-steaming", "cantonese-siu-mai", "story-double-skin-milk-texture"],
    [
      "hunan-chopped-chili-fish-head-and-steam",
      "dong-an-chicken",
      "story-chopped-chili-steaming-tray",
    ],
    ["yangzhou-tofu-and-knife-work", "wensi-tofu", "story-huaiyang-two-tofu-cuts"],
    [
      "minnan-and-taiwan-oyster-fritters",
      "xiamen-oyster-omelette",
      "story-oyster-fritters-across-stalls",
    ],
    [
      "tianjin-jianbing-and-breakfast-stalls",
      "tianjin-guobacai",
      "story-tianjin-jianbing-griddle-and-fillings",
    ],
    [
      "lanzhou-beef-noodles-and-the-counter",
      "uyghur-laghman",
      "story-lanzhou-counter-and-packaged-noodles",
    ],
    [
      "jianshui-steam-pot-chicken-and-condensation",
      "yunnan-small-pot-noodles",
      "story-jianshui-steam-pot-chimney",
    ],
    [
      "wuhan-hot-dry-noodles-and-sesame-paste",
      "wuhan-three-fresh-doupi",
      "story-wuhan-noodle-station-and-sesame",
    ],
    ["osaka-kitsune-udon-and-dashi", "shippoku-udon", "story-udon-two-broths"],
    ["mongolian-aaruul-and-milk-tea", "mongolian-aaruul", "story-aaruul-shaping-board"],
    ["roman-cacio-e-pepe-and-pasta-water", "gricia", "story-cacio-sauce-two-textures"],
  ])(
    "links the %s companion dish and displays its process illustration",
    async (guideId, dishId, storyImage) => {
      const guide = renderToStaticMarkup(await Guide(params(guideId)));
      const dish = renderToStaticMarkup(await Dish(params(dishId)));
      expect(guide).toContain(`href="/world-cuisine/dishes/${dishId}"`);
      expect(guide).toContain(`/images/${storyImage}-320.webp 320w`);
      expect(dish).toContain(`/images/cuisine-${dishId}-320.webp 320w`);
    }
  );

  it("returns the App Router 404 for every unknown atlas identifier", async () => {
    for (const render of [Region, Cuisine, Dish, Guide]) {
      await expect(render(params("__unknown__"))).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
    }
  });
});
