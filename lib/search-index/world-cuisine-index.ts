import {
  CUISINES,
  CUISINE_DESCRIPTION,
  CUISINE_ROOT,
  CUISINE_TITLE,
  DISHES,
  REGIONS,
  cuisineHref,
  dishHref,
  regionHref,
} from "@/lib/world-cuisine";
import type { SearchDocument } from "./types";

export function worldCuisineDocuments(): SearchDocument[] {
  return [
    {
      id: "world-cuisine",
      title: CUISINE_TITLE,
      subtitle: "World Cuisine",
      content: CUISINE_DESCRIPTION,
      section: "world-cuisine",
      url: CUISINE_ROOT,
      type: "page",
    },
    ...REGIONS.map(
      (region): SearchDocument => ({
        id: `world-cuisine-region-${region.slug}`,
        title: `${region.name}饮食`,
        subtitle: "",
        content: "",
        section: "world-cuisine",
        url: regionHref(region.slug),
        type: "page",
      })
    ),
    ...CUISINES.map(
      (cuisine): SearchDocument => ({
        id: `world-cuisine-area-${cuisine.slug}`,
        title: cuisine.name,
        subtitle: "",
        content: "",
        section: "world-cuisine",
        url: cuisineHref(cuisine.slug),
        type: "page",
      })
    ),
    ...DISHES.map(
      (dish): SearchDocument => ({
        id: `world-cuisine-dish-${dish.slug}`,
        title: dish.name,
        subtitle: dish.nativeName ?? "",
        aliases: dish.slug.replaceAll("-", " "),
        content: "",
        section: "world-cuisine",
        url: dishHref(dish.slug),
        type: "dish",
      })
    ),
  ];
}
