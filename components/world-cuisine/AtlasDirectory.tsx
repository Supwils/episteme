import Link from "next/link";
import type { Cuisine } from "@/content/world-cuisine/cuisines";
import { cuisineHref, dishCount, dishHref, guideHref, type DishGroup } from "@/lib/world-cuisine";
import type { KnowledgeItem } from "@/lib/knowledge-domain";
import { AtlasPhoto } from "./AtlasPhoto";
import styles from "./atlas.module.css";

const GUIDE_PHOTOS: Readonly<Record<string, string>> = {
  "sichuan-layered-seasoning": "mapo-tofu",
  "peking-duck-two-ovens": "peking-duck",
  "cantonese-dim-sum-and-teahouses": "cantonese-siu-mai",
  "shunde-double-skin-milk-and-steaming": "shunde-double-skin-milk",
  "hunan-chopped-chili-fish-head-and-steam": "hunan-chopped-chili-fish-head",
  "yangzhou-tofu-and-knife-work": "wensi-tofu",
  "minnan-and-taiwan-oyster-fritters": "taiwan-oyster-omelette",
  "tianjin-jianbing-and-breakfast-stalls": "tianjin-jianbing-guozi",
  "lanzhou-beef-noodles-and-the-counter": "lanzhou-beef-noodles",
  "jianshui-steam-pot-chicken-and-condensation": "yunnan-steam-pot-chicken",
  "wuhan-hot-dry-noodles-and-sesame-paste": "wuhan-hot-dry-noodles",
  "washoku-and-dashi": "chawanmushi",
  "osaka-and-hiroshima-okonomiyaki": "hiroshima-okonomiyaki",
  "osaka-kitsune-udon-and-dashi": "kansai-kitsune-udon",
  "mongolian-aaruul-and-milk-tea": "mongolian-aaruul",
  "korean-table-and-kimjang": "bibimbap",
  "southeast-asian-street-food": "pho-bo",
  "javanese-tempe-and-frying": "tempe-mendoan",
  "philippine-adobo-and-vinegar": "filipino-adobo",
  "indian-regional-kitchens": "dosa",
  "sri-lankan-rice-and-coconut": "string-hoppers",
  "french-table-and-service": "ratatouille",
  "baguette-and-croissant": "croissant",
  "nice-socca-and-copper-pans": "socca",
  "neapolitan-pizza-and-standards": "pizza-napoletana",
  "roman-cacio-e-pepe-and-pasta-water": "cacio-e-pepe",
  "cornish-pasty-crimping-and-pgi": "cornish-pasty",
  "ukrainian-borscht-at-the-table": "ukrainian-borscht",
  "african-staples-and-stews": "ethiopian-injera",
  "egyptian-koshari-and-the-counter": "egyptian-koshari",
  "ivorian-attieke-from-lagoons": "ivoirian-garba",
  "quebec-poutine-and-cheese-curds": "quebec-poutine",
  "trinidad-doubles-and-breakfast-stalls": "trinidad-doubles",
  "mexican-maize-and-nixtamal": "corn-tortilla",
  "michelin-guide-and-beyond": "michelin-guide-and-beyond",
  "central-asian-pilaf": "uzbek-plov",
  "flatbreads-of-anatolia-and-caucasus": "turkish-gozleme",
  "iranian-tahdig-and-steamed-rice": "tahdig",
  "peruvian-coast-and-highlands": "peruvian-ceviche",
  "bahia-acaraje-and-street-stalls": "acaraje",
  "pacific-earth-ovens": "maori-hangi",
  "pacific-coconut-fish": "tahitian-poisson-cru",
};

export function CuisineList({ cuisines }: { cuisines: readonly Cuisine[] }) {
  return (
    <ul className={styles.cards}>
      {cuisines.map((cuisine) => (
        <li key={cuisine.slug}>
          <h3>
            <Link href={cuisineHref(cuisine.slug)}>{cuisine.name}</Link>
          </h3>
          <p>{cuisine.description}</p>
          <span className={styles.meta}>{dishCount(cuisine.slug)} 道菜</span>
        </li>
      ))}
    </ul>
  );
}

export function GuideList({
  guides,
  illustrated = false,
  anchors,
}: {
  guides: readonly KnowledgeItem[];
  illustrated?: boolean;
  anchors?: Readonly<Record<string, string>>;
}) {
  return (
    <ul className={styles.cards}>
      {guides.map((guide) => {
        const photo = GUIDE_PHOTOS[guide.slug];
        const anchor = anchors?.[guide.slug];
        const href = guideHref(guide.slug);
        return (
          <li key={guide.slug}>
            {illustrated && photo ? <AtlasPhoto subject={photo} /> : null}
            <h3>
              <Link
                href={anchor ? href + "#" + anchor : href}
                prefetch={anchor ? false : undefined}
              >
                {guide.title}
              </Link>
            </h3>
            <p>{guide.excerpt}</p>
          </li>
        );
      })}
    </ul>
  );
}

export function DishGroups({ groups }: { groups: readonly DishGroup[] }) {
  return (
    <div className={styles.groups}>
      {groups.map((group) => (
        <section key={group.slug} id={group.slug} aria-labelledby={`${group.slug}-title`}>
          <h2 id={`${group.slug}-title`}>
            {group.name} <span className={styles.meta}>{group.dishes.length} 道</span>
          </h2>
          <ul className={styles.dishList}>
            {group.dishes.map((dish) => (
              <li key={dish.slug}>
                <AtlasPhoto subject={dish.slug} thumbnail />
                <Link className={styles.dishLink} href={dishHref(dish.slug)} prefetch={false}>
                  {dish.name}
                </Link>
                <p>{dish.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
