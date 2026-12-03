import { notFound } from "next/navigation";
import { AtlasBreadcrumb } from "@/components/world-cuisine/AtlasNavigation";
import { CuisineList } from "@/components/world-cuisine/AtlasDirectory";
import styles from "@/components/world-cuisine/atlas.module.css";
import {
  CUISINE_TITLE,
  REGIONS,
  getCuisinesInRegion,
  getRegion,
  regionHref,
} from "@/lib/world-cuisine";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return REGIONS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) return {};
  return {
    title: `${region.name} — ${CUISINE_TITLE}`,
    description: region.description,
    alternates: { canonical: regionHref(slug) },
  };
}

export default async function RegionPage({ params }: PageProps) {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) notFound();
  return (
    <div className={styles.shell}>
      <AtlasBreadcrumb items={[{ label: region.name }]} />
      <header className={styles.pageHeading}>
        <h1>{region.name}</h1>
        <p className={styles.lede}>{region.description}</p>
      </header>
      <section className={styles.section} aria-labelledby="regional-cuisines">
        <h2 id="regional-cuisines">菜系与饮食分区</h2>
        <CuisineList cuisines={getCuisinesInRegion(slug)} />
      </section>
    </div>
  );
}
