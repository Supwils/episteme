import { CUISINES, REGIONS } from "@/content/world-cuisine/cuisines";
import { CHINESE_DISHES } from "@/content/world-cuisine/dishes/china";
import { ASIAN_DISHES } from "@/content/world-cuisine/dishes/asia";
import { EUROPEAN_DISHES } from "@/content/world-cuisine/dishes/europe";
import { GLOBAL_DISHES } from "@/content/world-cuisine/dishes/global";
import type { DishGroupInput } from "@/content/world-cuisine/dishes/format";
import { CUISINE_ROOT } from "./world-cuisine-identity";

export { CUISINES, REGIONS };

export {
  CUISINE_ACCENT,
  CUISINE_DESCRIPTION,
  CUISINE_ROOT,
  CUISINE_TITLE,
} from "./world-cuisine-identity";

export const cuisineHref = (slug: string) => `${CUISINE_ROOT}/cuisines/${slug}`;
export const regionHref = (slug: string) => `${CUISINE_ROOT}/regions/${slug}`;
export const dishHref = (slug: string) => `${CUISINE_ROOT}/dishes/${slug}`;
export const guideHref = (slug: string) => `${CUISINE_ROOT}/guides/${slug}`;

export interface CuisineDish {
  slug: string;
  name: string;
  nativeName?: string;
  description: string;
  cuisine: string;
  group: string;
}

export interface DishGroup {
  slug: string;
  name: string;
  dishes: readonly CuisineDish[];
}

const CATALOG: Readonly<Record<string, readonly DishGroupInput[]>> = {
  china: CHINESE_DISHES,
  ...ASIAN_DISHES,
  ...EUROPEAN_DISHES,
  ...GLOBAL_DISHES,
};

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function readGroup(cuisine: string, input: DishGroupInput): DishGroup {
  const dishes = input.rows
    .trim()
    .split("\n")
    .map((row) => {
      const [slug, name, nativeName, description, ...extra] = row
        .split("|")
        .map((cell) => cell.trim());
      if (!slug || !SLUG.test(slug) || !name || !description || extra.length > 0) {
        throw new Error(`Invalid dish row in ${cuisine}/${input.slug}: ${row}`);
      }
      return {
        slug,
        name,
        nativeName: nativeName || undefined,
        description,
        cuisine,
        group: input.slug,
      };
    });
  return { slug: input.slug, name: input.name, dishes };
}

const groups = new Map(
  Object.entries(CATALOG).map(
    ([cuisine, input]) => [cuisine, input.map((group) => readGroup(cuisine, group))] as const
  )
);

export const DISHES = [...groups.values()].flatMap((list) => list.flatMap((group) => group.dishes));
const dishBySlug = new Map(DISHES.map((dish) => [dish.slug, dish]));
if (dishBySlug.size !== DISHES.length) throw new Error("World cuisine dish slugs must be unique");

export const getDish = (slug: string) => dishBySlug.get(slug);
export const getCuisine = (slug: string) => CUISINES.find((cuisine) => cuisine.slug === slug);
export const getRegion = (slug: string) => REGIONS.find((region) => region.slug === slug);
export const getCuisinesInRegion = (slug: string) =>
  CUISINES.filter((cuisine) => cuisine.region === slug);
export const getDishesForCuisine = (slug: string): readonly DishGroup[] => groups.get(slug) ?? [];
export const dishCount = (cuisine: string) =>
  getDishesForCuisine(cuisine).reduce((total, group) => total + group.dishes.length, 0);
