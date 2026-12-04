import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import {
  BIG_FIVE_ESTIMATES,
  PERMIAN_LOSS_REESTIMATE,
  getAllExtinctions,
  getExtinctionById,
} from "@/subjects/life-science/lib/extinctions";
import { FadeInSection } from "@/components/FadeInSection";
import { SITE_URL } from "@/lib/constants";
import { serializeJsonLd, createArticleJsonLd } from "@/lib/jsonld";
import SafeRender from "@/components/SafeRender";
import RelatedContent from "@/components/RelatedContent";
import { LifeScienceContextLinks } from "@/subjects/life-science/components/LifeScienceContextLinks";
import { getTimelineContextForExtinction } from "@/subjects/life-science/lib/reading-context";
import { TableOfContents } from "@/components/TableOfContents";
import { ArticleLayout } from "@/components/ArticleLayout";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const extinction = getExtinctionById(slug);
  if (!extinction) notFound();
  const description = `${extinction.dateDisplay}。${extinction.description}`;
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(extinction.name)}&section=life-science&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/life-science/extinctions/${slug}`, {
    title: `${extinction.name} — 生命科学`,
    description,
    openGraph: {
      title: `${extinction.name} — 生命科学`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

export default async function ExtinctionDetailPage({ params }: Props) {
  const { slug } = await params;
  const extinction = getExtinctionById(slug);
  if (!extinction) notFound();

  const allExtinctions = getAllExtinctions();
  const currentIndex = allExtinctions.findIndex((e) => e.id === slug);
  const prev = currentIndex > 0 ? allExtinctions[currentIndex - 1] : null;
  const next = currentIndex < allExtinctions.length - 1 ? allExtinctions[currentIndex + 1] : null;

  const jsonLd = createArticleJsonLd({
    title: `${extinction.name}（${extinction.nameEn}）`,
    description: `${extinction.dateDisplay}。${extinction.description}`,
    url: `${SITE_URL}/life-science/extinctions/${slug}`,
    keywords: [extinction.name, extinction.nameEn, extinction.dateDisplay, "mass extinction"],
  });

  return (
    <ArticleLayout
      backHref="/life-science/extinctions"
      url={`/life-science/extinctions/${slug}`}
      backLabel="← 返回大灭绝"
      accent={extinction.accent}
      eyebrow={extinction.dateDisplay}
      eyebrowMeta={[`严重程度 ${extinction.severity}/5`]}
      title={extinction.name}
      titleEn={extinction.nameEn}
      content=""
      lede={extinction.description}
      sidebar={
        <>
          <TableOfContents accentColor="#4a9e6f" />
          <div className="border-border-faint bg-bg-near border p-5">
            <h3 className="font-display text-fg-primary mb-4 text-sm font-semibold tracking-wide">
              全部大灭绝事件
            </h3>
            <ul className="space-y-3" role="list">
              {allExtinctions.map((e) => {
                return (
                  <li key={e.id}>
                    <Link
                      href={`/life-science/extinctions/${e.id}`}
                      aria-current={e.id === slug ? "page" : undefined}
                      className="group flex items-start gap-3 text-sm transition-colors"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: e.accent }}
                      />
                      <span>
                        <span
                          className={`transition-colors ${e.id === slug ? "text-accent-green" : "text-fg-secondary group-hover:text-accent-green"}`}
                        >
                          {e.name}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      }
      sidebarClassName="space-y-6"
      prev={prev && { href: `/life-science/extinctions/${prev.id}`, title: prev.name }}
      next={next && { href: `/life-science/extinctions/${next.id}`, title: next.name }}
      prevLabel="上一次"
      nextLabel="下一次"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <section className="mb-10" aria-labelledby="loss-estimates">
        <h2 id="loss-estimates" className="font-display text-fg-primary mb-4 text-xl font-semibold">
          损失估计
        </h2>
        <dl className="mb-3 grid grid-cols-2 gap-3">
          <div className="border-border-faint bg-bg-near border p-4">
            <dt className="text-fg-secondary text-sm">物种损失</dt>
            <dd className="font-display text-fg-primary mt-1 text-3xl font-semibold tabular-nums">
              {extinction.speciesLostPercent}%
            </dd>
          </div>
          <div className="border-border-faint bg-bg-near border p-4">
            <dt className="text-fg-secondary text-sm">属的损失</dt>
            <dd className="font-display text-fg-primary mt-1 text-3xl font-semibold tabular-nums">
              {extinction.generaLostPercent}%
            </dd>
          </div>
        </dl>
        <p className="text-fg-secondary text-sm leading-relaxed">
          以上为{" "}
          <a
            href={BIG_FIVE_ESTIMATES.href}
            className="text-accent-green underline underline-offset-4"
          >
            {BIG_FIVE_ESTIMATES.label}
          </a>{" "}
          的汇总估计。
          {extinction.id === "permian" ? (
            <>
              {" "}
              <a
                href={PERMIAN_LOSS_REESTIMATE.href}
                className="text-accent-green underline underline-offset-4"
              >
                {PERMIAN_LOSS_REESTIMATE.label}
              </a>{" "}
              区分背景灭绝后，对二叠纪末海洋物种损失的估计约为 {PERMIAN_LOSS_REESTIMATE.percent}%。
            </>
          ) : null}
        </p>
      </section>

      <FadeInSection className="mb-12">
        <h2 id="causes" className="font-display text-fg-primary mb-4 text-xl font-semibold">
          灭绝原因
        </h2>
        <ul className="space-y-3">
          {extinction.causes.map((cause) => (
            <li key={cause} className="flex items-start gap-3">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: extinction.accent }}
              />
              <span className="text-fg-secondary text-sm leading-relaxed">{cause}</span>
            </li>
          ))}
        </ul>
        <a
          href={extinction.evidence.href}
          className="text-accent-green focus-visible:outline-accent-green mt-4 inline-block text-sm underline underline-offset-4 focus-visible:outline-2"
        >
          {extinction.evidence.label}
        </a>
      </FadeInSection>

      <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div
          className="border-border-faint bg-bg-near border p-6"
          style={{ borderLeftColor: "var(--color-danger)", borderLeftWidth: "3px" }}
        >
          <h3
            id="victims"
            className="font-display mb-3 text-sm font-semibold"
            style={{ color: "var(--color-danger)" }}
          >
            受影响的类群
          </h3>
          <p className="text-fg-secondary text-sm leading-relaxed">{extinction.affected}</p>
        </div>
        <div
          className="border-border-faint bg-bg-near border p-6"
          style={{ borderLeftColor: "var(--color-accent-green)", borderLeftWidth: "3px" }}
        >
          <h3
            id="aftermath"
            className="font-display mb-3 text-sm font-semibold"
            style={{ color: "var(--color-accent-green)" }}
          >
            后续影响
          </h3>
          <p className="text-fg-secondary text-sm leading-relaxed">{extinction.aftermath}</p>
        </div>
      </div>

      <LifeScienceContextLinks
        id="extinction-timeline-context"
        title="进化时间线"
        links={getTimelineContextForExtinction(slug)}
      />

      <SafeRender>
        <RelatedContent slug={slug} domain="life-science" entityId={slug} />
      </SafeRender>
    </ArticleLayout>
  );
}
