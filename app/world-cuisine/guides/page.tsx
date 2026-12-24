import type { Metadata } from "next";
import {
  AtlasBreadcrumb,
  AtlasHeading,
  AtlasLinks,
} from "@/components/world-cuisine/AtlasNavigation";
import { GuideList } from "@/components/world-cuisine/AtlasDirectory";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import styles from "@/components/world-cuisine/atlas.module.css";
import { CUISINE_RECIPES } from "@/content/world-cuisine/recipes";
import { CUISINE_ROOT, CUISINE_TITLE, DISHES, dishHref } from "@/lib/world-cuisine";
import { cuisineGuides } from "@/lib/world-cuisine-guides";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `专题文章与食谱 — ${CUISINE_TITLE}`,
  description: "从厨房技法、地方餐桌和饮食制度读懂代表菜肴，另有带计量和步骤的家庭做法。",
  alternates: { canonical: `${CUISINE_ROOT}/guides` },
};

export default function CuisineGuidesPage() {
  const guides = cuisineGuides.getAll();
  const institutions = guides.filter((guide) => guide.category === "饮食制度");
  const features = guides.filter((guide) => guide.category !== "饮食制度");
  return (
    <div className={`${PAGE_FRAME_CLASS} ${styles.shell}`}>
      <AtlasBreadcrumb items={[{ label: "专题文章与食谱" }]} />
      <AtlasHeading title="专题文章与食谱" description={metadata.description} />
      <section className={styles.section} aria-labelledby="read-cuisine">
        <h2 id="read-cuisine">风味、技法与来历</h2>
        <GuideList guides={features} illustrated />
      </section>
      <section className={styles.section} aria-labelledby="food-systems">
        <h2 id="food-systems">饮食制度</h2>
        <GuideList guides={institutions} illustrated />
      </section>
      <section className={styles.section} aria-labelledby="home-recipes">
        <h2 id="home-recipes">家庭食谱</h2>
        <AtlasLinks
          links={DISHES.filter((dish) => CUISINE_RECIPES[dish.slug]).map((dish) => ({
            href: `${dishHref(dish.slug)}#recipe-heading`,
            title: dish.name,
          }))}
        />
      </section>
    </div>
  );
}
