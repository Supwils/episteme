"use client";

import dynamic from "next/dynamic";

// Each of these shows on a handful of slugs. next/dynamic only splits a chunk
// when it is called from a client module, so importing them from the server
// page made all ~90 concept articles download them. They still render on the
// server; the placeholder covers the chunk fetch after a client navigation.
function reserving(minHeight: string) {
  return function InteractiveLoading() {
    return (
      <p
        role="status"
        className={`text-fg-muted flex items-center justify-center text-sm ${minHeight}`}
      >
        示意正在载入
      </p>
    );
  };
}

export const FunctionPlotter = dynamic(
  () => import("@/subjects/mathematics/components/visualizations/FunctionPlotter"),
  { loading: reserving("min-h-[30rem]") }
);

export const FractalExplorer = dynamic(
  () =>
    import("@/subjects/mathematics/components/visualizations/FractalExplorer").then(
      (module) => module.FractalExplorer
    ),
  { loading: reserving("min-h-[36rem]") }
);

// Was a static route at the article's own URL, which shadowed [slug] and hid
// the published article; it now opens the article.
export const NumberLineConcepts = dynamic(
  () => import("@/subjects/mathematics/components/visualizations/NumberLineConcepts"),
  { loading: reserving("min-h-[24rem]") }
);

// Was a static route at the article's own URL, which shadowed [slug] and hid
// the published article; it now opens the article.
export const ProbabilityVisualizer = dynamic(
  () => import("@/subjects/mathematics/components/visualizations/ProbabilityVisualizer"),
  { loading: reserving("min-h-[48rem]") }
);

export const SlidingPuzzleControls = dynamic(
  () => import("@/components/article-visuals/SlidingPuzzleControls"),
  { loading: reserving("min-h-[17rem]") }
);
