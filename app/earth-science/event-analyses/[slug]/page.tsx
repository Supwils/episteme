import type { Metadata } from "next";
import { DomainArticleWithPlate } from "@/components/domain/DomainArticleWithPlate";
import { engineArticleMetadata } from "@/lib/article-canonical";

const DOMAIN = "earth-science",
  SECTION = "event-analyses";

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return engineArticleMetadata(DOMAIN, SECTION, (await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <DomainArticleWithPlate domain={DOMAIN} section={SECTION} slug={(await params).slug} />;
}
