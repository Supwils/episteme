import type { Metadata } from "next";
import Link from "next/link";
import { VISUAL_READING_PATH } from "@/lib/visual-reading-path";
import { VISUAL_GUIDE_ANCHORS } from "@/content/world-cuisine/visual-guides";
import { AtlasPhoto } from "@/components/world-cuisine/AtlasPhoto";
import { AtlasHeading, AtlasSearch } from "@/components/world-cuisine/AtlasNavigation";
import { GuideList } from "@/components/world-cuisine/AtlasDirectory";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import styles from "@/components/world-cuisine/atlas.module.css";
import {
  CUISINES,
  CUISINE_DESCRIPTION,
  CUISINE_ROOT,
  CUISINE_TITLE,
  DISHES,
  REGIONS,
  dishHref,
  getCuisinesInRegion,
  regionHref,
} from "@/lib/world-cuisine";
import { cuisineGuides } from "@/lib/world-cuisine-guides";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `${CUISINE_TITLE} — Episteme · 格致`,
  description: CUISINE_DESCRIPTION,
  alternates: { canonical: CUISINE_ROOT },
  openGraph: {
    title: CUISINE_TITLE,
    description: CUISINE_DESCRIPTION,
    url: CUISINE_ROOT,
    type: "website",
    images: [
      {
        url: "/images/cuisine-atlas-1280.webp",
        width: 1280,
        height: 853,
        alt: "来自不同饮食传统的三道菜",
      },
    ],
  },
};

const FEATURED_DISHES = ["mapo-tofu", "ethiopian-injera", "pizza-napoletana"] as const;

export default function WorldCuisinePage() {
  const guides = Object.keys(VISUAL_GUIDE_ANCHORS).flatMap(
    (slug) => cuisineGuides.getBySlug(slug) ?? []
  );
  const featured = FEATURED_DISHES.flatMap((id) => DISHES.find((dish) => dish.slug === id) ?? []);

  return (
    <div className={`${PAGE_FRAME_CLASS} ${styles.shell}`}>
      <div className={styles.hero}>
        <AtlasHeading title={CUISINE_TITLE} description={CUISINE_DESCRIPTION}>
          <p className={styles.meta}>
            {REGIONS.length} 个地域 · {CUISINES.length} 个饮食分区 · {DISHES.length} 道菜
          </p>
          <AtlasSearch />
        </AtlasHeading>
        <AtlasPhoto subject="atlas" priority />
      </div>
      <section className={styles.section} aria-labelledby="atlas-guides">
        <h2 id="atlas-guides">看图读懂三种做法</h2>
        <GuideList guides={guides} anchors={VISUAL_GUIDE_ANCHORS} illustrated />
        <Link className={styles.dishLink} href={`${CUISINE_ROOT}/guides`}>
          浏览全部专题文章
        </Link>
        <Link
          className={styles.dishLink}
          href={`${VISUAL_READING_PATH}#visual-cuisine`}
          prefetch={false}
        >
          看图与动手
        </Link>
      </section>
      <section className={styles.section} aria-labelledby="atlas-regions">
        <h2 id="atlas-regions">按地域浏览</h2>
        <ul className={styles.cards}>
          {REGIONS.map((region) => {
            const cuisines = getCuisinesInRegion(region.slug);
            return (
              <li key={region.slug}>
                <h3>
                  <Link href={regionHref(region.slug)}>{region.name}</Link>
                </h3>
                <p>{region.description}</p>
                <p className={styles.meta}>
                  {cuisines
                    .slice(0, 3)
                    .map((cuisine) => cuisine.name)
                    .join("、")}
                  {cuisines.length > 3 ? `等 ${cuisines.length} 个分区` : ""}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
      <section className={styles.section} aria-labelledby="atlas-dishes">
        <h2 id="atlas-dishes">三道菜的看点</h2>
        <ul className={styles.cards}>
          {featured.map((dish) => (
            <li key={dish.slug}>
              <AtlasPhoto subject={dish.slug} />
              <h3>
                <Link href={dishHref(dish.slug)}>{dish.name}</Link>
              </h3>
              <p>{dish.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
