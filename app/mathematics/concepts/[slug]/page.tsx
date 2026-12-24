import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { getMathConceptBySlug, getAllMathConcepts } from "@/subjects/mathematics/lib/concepts";
import { mathFigureLabel } from "@/subjects/mathematics/lib/mathematician-label";
import { MATHEMATICS_ACCENT } from "@/subjects/mathematics/lib/constants";
import { PROBABILITY_EXPERIMENT_ID } from "@/subjects/mathematics/components/visualizations/probability-experiment";
import { GaloisFigure } from "@/components/article-visuals/GaloisFigure";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { SITE_URL } from "@/lib/constants";
import { serializeJsonLd, createDefinedTermJsonLd } from "@/lib/jsonld";
import SafeRender from "@/components/SafeRender";
import RelatedContent from "@/components/RelatedContent";
import { TableOfContents } from "@/components/TableOfContents";
import { ArticleLayoutWithPlate } from "@/components/article-visuals/ArticleLayoutWithPlate";
import { LabInviteCard } from "@/components/domain/LabInviteCard";
import {
  FractalExplorer,
  FunctionPlotter,
  NumberLineConcepts,
  ProbabilityVisualizer,
  SlidingPuzzleControls,
} from "./ConceptInteractives";

const INTERACTIVE_CONCEPTS = new Set(["derivative", "integral", "limit"]);
const MATRIX_CONCEPTS = new Set(["linear-algebra", "linear-transformation", "matrix"]);

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const concept = getMathConceptBySlug(slug);
  if (!concept) notFound();
  const description =
    concept.summary ?? `${concept.title_en}：${concept.field}。${concept.tags.join("、")}`;
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(concept.title)}&section=mathematics&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/mathematics/concepts/${slug}`, {
    title: `${concept.title} — 数学概念`,
    description,
    openGraph: {
      title: `${concept.title} — 数学概念`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

export default async function MathConceptDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const concept = getMathConceptBySlug(slug);
  if (!concept) notFound();

  const allConcepts = getAllMathConcepts();
  const currentIndex = allConcepts.findIndex((c) => c.slug === slug);
  const prevConcept = (currentIndex > 0 ? allConcepts[currentIndex - 1] : null) ?? null;
  const nextConcept =
    (currentIndex < allConcepts.length - 1 ? allConcepts[currentIndex + 1] : null) ?? null;

  const figureLabels = concept.key_figures.map((id) => mathFigureLabel(id, concept.content));

  const jsonLd = createDefinedTermJsonLd({
    name: `${concept.title}（${concept.title_en}）`,
    description: `${concept.title_en}：${concept.field}。${concept.tags.join("、")}`,
    url: `${SITE_URL}/mathematics/concepts/${slug}`,
    inDefinedTermSet: "Mathematical Concepts",
    keywords: [
      concept.title,
      concept.title_en,
      concept.field,
      ...concept.key_figures,
      ...concept.tags,
    ],
  });

  return (
    <ArticleLayoutWithPlate
      backHref="/mathematics/concepts"
      url={`/mathematics/concepts/${slug}`}
      backLabel="← 返回概念"
      accent={MATHEMATICS_ACCENT}
      eyebrow={concept.field}
      title={concept.title}
      titleEn={concept.title_en}
      lede={concept.summary}
      content={concept.content}
      plateExperiment={
        slug === "why-the-last-two-sliding-tiles-cannot-swap" ? (
          <SlidingPuzzleControls />
        ) : undefined
      }
      meta={concept.key_figures.length > 0 ? <>关键人物：{figureLabels.join("、")}</> : undefined}
      tags={concept.tags}
      sidebar={<TableOfContents accentColor={MATHEMATICS_ACCENT} />}
      prev={
        prevConcept && {
          href: `/mathematics/concepts/${prevConcept.slug}`,
          title: prevConcept.title,
        }
      }
      next={
        nextConcept && {
          href: `/mathematics/concepts/${nextConcept.slug}`,
          title: nextConcept.title,
        }
      }
      prevLabel="上一个"
      nextLabel="下一个"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {slug === "fractal" && (
        <div className="mb-12">
          <FractalExplorer />
        </div>
      )}

      {slug === "number-line" && (
        <div className="mb-12">
          <NumberLineConcepts />
        </div>
      )}

      {concept.content ? (
        <MarkdownRenderer
          content={concept.content}
          accentColor={MATHEMATICS_ACCENT}
          domain="mathematics"
          afterOpeningSection={
            slug === "probability" ? (
              <div id={PROBABILITY_EXPERIMENT_ID} className="scroll-mt-24" tabIndex={-1}>
                <noscript>
                  <style>{`#${PROBABILITY_EXPERIMENT_ID} [data-sampling-controls] { display: none; }`}</style>
                  <section
                    aria-label="概率抽样实验"
                    className="border-border-faint bg-bg-panel my-6 rounded-xl border p-5"
                  >
                    <h3 className="font-display text-fg-primary text-lg">
                      试多少次，频率才接近概率？
                    </h3>
                    <p className="text-fg-secondary mt-2 text-sm">
                      假设抛一枚均匀硬币十次，有六次正面。正面的累计频率为 60%，理论概率仍是
                      50%。再抛一次，若为反面，累计频率变为 6 ÷ 11，约为 55%。
                    </p>
                  </section>
                </noscript>
                <div data-sampling-controls>
                  <ProbabilityVisualizer />
                </div>
              </div>
            ) : slug === "galois-theory" ? (
              <GaloisFigure />
            ) : undefined
          }
        />
      ) : (
        <div className="border-border-faint bg-bg-panel border p-8 text-center">
          <p className="text-fg-muted text-sm">详细内容正在编写中。</p>
        </div>
      )}

      {MATRIX_CONCEPTS.has(slug) && (
        <LabInviteCard
          href="/mathematics/concepts/matrix-transformer#matrix-composition"
          label="二维矩阵变换"
          tease="先剪切再拉伸，和先拉伸再剪切有什么区别？交换两步的顺序，查看基向量的坐标。"
        />
      )}

      {(slug === "probability" || slug === "statistics") && (
        <LabInviteCard
          href="/mathematics/distributions"
          label="概率分布"
          tease="拖动参数，看正态、均匀、指数和二项分布的形状怎样变化。"
        />
      )}

      {INTERACTIVE_CONCEPTS.has(slug) && (
        <section className="my-10">
          <h2 className="font-display text-fg-primary mb-4 text-[1.25rem] leading-snug font-semibold">
            交互式函数绘图
          </h2>
          <p className="text-fg-secondary mb-4 text-base leading-relaxed">
            点按曲线追踪坐标，鼠标拖拽平移；按住 Ctrl 或 ⌘ 滚动滚轮缩放，也可以用工具栏的 − / +
            按钮。触屏滑动页面；需要移动图表时，先点「触屏平移」，松手后恢复滚动。
          </p>
          <FunctionPlotter />
        </section>
      )}

      <SafeRender>
        <RelatedContent slug={slug} domain="mathematics" entityId={slug} />
      </SafeRender>
    </ArticleLayoutWithPlate>
  );
}
