import type { Metadata } from "next";
import WaterDensityControls from "@/components/article-visuals/WaterDensityControls";
import { DomainArticleWithPlate } from "@/components/domain/DomainArticleWithPlate";
import { engineArticleMetadata } from "@/lib/article-canonical";

const DOMAIN = "chemistry";
const SECTION = "substances";

export function generateStaticParams() {
  return []; // On-demand SSG: build on first request, then cache until the next deployment
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return engineArticleMetadata(DOMAIN, SECTION, (await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <DomainArticleWithPlate
      domain={DOMAIN}
      section={SECTION}
      slug={slug}
      plateExperiment={slug === "water" ? <WaterDensityControls /> : undefined}
    />
  );
}
