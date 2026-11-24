import type { Metadata } from "next";
import { PracticeArticle } from "@/components/domain/PracticeArticle";
import { engineArticleMetadata } from "@/lib/article-canonical";
import { PRACTICE_SECTION } from "@/lib/new-domains";

const domain = "political-science";
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return engineArticleMetadata(domain, PRACTICE_SECTION.key, (await params).slug);
}

export default async function PracticeArticlePage({ params }: Props) {
  return <PracticeArticle domain={domain} slug={(await params).slug} />;
}
