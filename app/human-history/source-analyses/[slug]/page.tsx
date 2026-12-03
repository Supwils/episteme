import type { Metadata } from "next";
import { VenusTableFigure } from "@/components/article-visuals/VenusTableFigure";
import { DomainArticle } from "@/components/domain/DomainArticle";
import { engineArticleMetadata } from "@/lib/article-canonical";

const DOMAIN = "human-history",
  SECTION = "source-analyses";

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
  const { slug } = await params;
  return (
    <DomainArticle
      domain={DOMAIN}
      section={SECTION}
      slug={slug}
      afterOpeningSection={slug === "dresden-codex-venus-table" ? <VenusTableFigure /> : undefined}
    />
  );
}
