import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import { getExperimentBySlug } from "@/lib/experiments";
import InteractiveExperimentClient from "./InteractiveExperimentClient";
import { INTERACTIVE_EXPERIMENT_TITLES, isInteractiveExperimentSlug } from "./experiment-slugs";

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export const metadata: Metadata = {
  title: "互动思想实验 — 哲学思想 — Episteme · 格致",
  description: "交互式哲学思想实验，亲身体验电车难题、洞穴比喻等经典哲学问题",
  openGraph: {
    title: "互动思想实验 — 哲学思想",
    description: "交互式哲学思想实验，亲身体验电车难题、洞穴比喻等经典哲学问题",
    type: "website",
  },
};

export default async function InteractiveExperimentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isInteractiveExperimentSlug(slug)) notFound();
  const articleSlug = slug === "buridans-ass" ? "buridans-donkey" : slug;
  const article = getExperimentBySlug(articleSlug);
  if (!article) notFound();
  const { title, titleEn } = INTERACTIVE_EXPERIMENT_TITLES[slug];
  return (
    <div className={PAGE_FRAME_CLASS}>
      <Link
        href={`/philosophy/experiments/${articleSlug}`}
        className="text-fg-secondary hover:text-fg-primary mb-2 inline-flex min-h-11 items-center text-sm transition-colors"
      >
        ← 返回实验详情
      </Link>
      <PageHeader
        domain="philosophy"
        title={title}
        description={
          <>
            <span lang="en" className="text-fg-muted block italic">
              {titleEn}
            </span>
            {article.summary}
          </>
        }
      />
      <InteractiveExperimentClient slug={slug} />
    </div>
  );
}
