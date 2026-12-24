import { notFound } from "next/navigation";
import { OfflineArticle } from "@/components/article/OfflineArticle";
import { AtlasPhoto } from "@/components/world-cuisine/AtlasPhoto";
import {
  AtlasBreadcrumb,
  AtlasHeading,
  AtlasLinks,
} from "@/components/world-cuisine/AtlasNavigation";
import { RecipeSection } from "@/components/world-cuisine/RecipeSection";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import styles from "@/components/world-cuisine/atlas.module.css";
import { CUISINE_RECIPES } from "@/content/world-cuisine/recipes";
import { CUISINE_SOURCES, FOOD_REFERENCE } from "@/content/world-cuisine/sources";
import { cuisineGuides } from "@/lib/world-cuisine-guides";
import {
  CUISINE_TITLE,
  cuisineHref,
  dishHref,
  getCuisine,
  getDish,
  getDishesForCuisine,
  guideHref,
} from "@/lib/world-cuisine";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const dish = getDish(slug);
  if (!dish) return {};
  return {
    title: `${dish.name} — ${CUISINE_TITLE}`,
    description: dish.description,
    alternates: { canonical: dishHref(slug) },
    openGraph: {
      title: dish.name,
      description: dish.description,
      url: dishHref(slug),
      type: "article" as const,
    },
  };
}

export default async function DishPage({ params }: PageProps) {
  const { slug } = await params;
  const dish = getDish(slug);
  if (!dish) notFound();
  const cuisine = getCuisine(dish.cuisine);
  const group = getDishesForCuisine(dish.cuisine).find((item) => item.slug === dish.group);
  if (!cuisine || !group) notFound();

  const recipe = CUISINE_RECIPES[slug];
  const guides = cuisineGuides.getAll().filter((guide) => cuisine.guides?.includes(guide.slug));
  const nearby = group.dishes.filter((item) => item.slug !== slug).slice(0, 5);
  const sources = CUISINE_SOURCES[cuisine.slug] ?? [FOOD_REFERENCE];
  return (
    <article className={`${PAGE_FRAME_CLASS} ${styles.shell}`}>
      <OfflineArticle url={dishHref(slug)} />
      <AtlasBreadcrumb
        items={[
          { href: cuisineHref(cuisine.slug), label: cuisine.name },
          { href: `${cuisineHref(cuisine.slug)}#${group.slug}`, label: group.name },
          { label: dish.name },
        ]}
      />
      <AtlasHeading title={dish.name}>
        {dish.nativeName ? (
          <p className={styles.nativeName} dir="auto">
            {dish.nativeName}
          </p>
        ) : null}
      </AtlasHeading>
      <div className={styles.detail}>
        <div className={styles.prose}>
          <h2>菜品辨识</h2>
          <p>{dish.description}</p>
          {recipe ? <RecipeSection recipe={recipe} /> : null}
        </div>
        <AtlasPhoto subject={slug} />
      </div>
      <section className={styles.section} aria-labelledby="related-cuisine">
        <h2 id="related-cuisine">沿着餐桌继续读</h2>
        <AtlasLinks
          links={[
            ...nearby.map((item) => ({ href: dishHref(item.slug), title: item.name })),
            ...guides.map((guide) => ({ href: guideHref(guide.slug), title: guide.title })),
          ]}
        />
      </section>
      <section className={styles.section} aria-labelledby="dish-references">
        <h2 id="dish-references">分区资料与延伸阅读</h2>
        <AtlasLinks links={sources.map((source) => ({ href: source.href, title: source.title }))} />
      </section>
    </article>
  );
}
