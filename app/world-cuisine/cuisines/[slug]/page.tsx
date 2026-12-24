import { notFound } from "next/navigation";
import {
  AtlasBreadcrumb,
  AtlasHeading,
  AtlasLinks,
} from "@/components/world-cuisine/AtlasNavigation";
import { DishGroups, GuideList } from "@/components/world-cuisine/AtlasDirectory";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import styles from "@/components/world-cuisine/atlas.module.css";
import { CUISINE_SOURCES, FOOD_REFERENCE } from "@/content/world-cuisine/sources";
import { cuisineGuides } from "@/lib/world-cuisine-guides";
import {
  CUISINE_TITLE,
  cuisineHref,
  dishCount,
  getCuisine,
  getDishesForCuisine,
  getRegion,
  regionHref,
} from "@/lib/world-cuisine";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [{ slug: "china" }];
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const cuisine = getCuisine(slug);
  if (!cuisine) return {};
  return {
    title: `${cuisine.name} — ${CUISINE_TITLE}`,
    description: cuisine.description,
    alternates: { canonical: cuisineHref(slug) },
  };
}

export default async function CuisinePage({ params }: PageProps) {
  const { slug } = await params;
  const cuisine = getCuisine(slug);
  if (!cuisine) notFound();
  const region = getRegion(cuisine.region);
  const groups = getDishesForCuisine(slug);
  const guides = cuisineGuides.getAll().filter((guide) => cuisine.guides?.includes(guide.slug));
  const sources = CUISINE_SOURCES[slug] ?? [FOOD_REFERENCE];
  return (
    <div className={`${PAGE_FRAME_CLASS} ${styles.shell}`}>
      <AtlasBreadcrumb
        items={[
          { href: regionHref(cuisine.region), label: region?.name ?? "地域" },
          { label: cuisine.name },
        ]}
      />
      <AtlasHeading title={cuisine.name} description={cuisine.description}>
        <p className={styles.meta}>
          {dishCount(slug)} 道菜，按 {groups.length} 组浏览
        </p>
      </AtlasHeading>
      {groups.length > 1 ? (
        <nav aria-label="菜品分组">
          <AtlasLinks
            links={groups.map((group) => ({ href: `#${group.slug}`, title: group.name }))}
          />
        </nav>
      ) : null}
      {guides.length > 0 ? (
        <section className={styles.section} aria-labelledby="cuisine-guides">
          <h2 id="cuisine-guides">了解这种饮食传统</h2>
          <GuideList guides={guides} />
        </section>
      ) : null}
      <DishGroups groups={groups} />
      <section className={styles.section} aria-labelledby="cuisine-sources">
        <h2 id="cuisine-sources">分区资料与延伸阅读</h2>
        <AtlasLinks links={sources.map((source) => ({ href: source.href, title: source.title }))} />
      </section>
    </div>
  );
}
