import type { Metadata } from "next";
import { DomainArticleWithPlate } from "@/components/domain/DomainArticleWithPlate";
import { engineArticleMetadata } from "@/lib/article-canonical";

const DOMAIN = "chemistry";
const SECTION = "methods";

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

export default async function ChemistryMethodArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DomainArticleWithPlate domain={DOMAIN} section={SECTION} slug={slug} />;
}
