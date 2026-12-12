"use client";

import dynamic from "next/dynamic";

export const FunctionPlotter = dynamic(
  () => import("@/subjects/mathematics/components/visualizations/FunctionPlotter")
);

export const FractalExplorer = dynamic(() =>
  import("@/subjects/mathematics/components/visualizations/FractalExplorer").then(
    (module) => module.FractalExplorer
  )
);

// Was a static route at the article's own URL, which shadowed [slug] and hid
// the published article; it now opens the article.
export const NumberLineConcepts = dynamic(
  () => import("@/subjects/mathematics/components/visualizations/NumberLineConcepts")
);

// Was a static route at the article's own URL, which shadowed [slug] and hid
// the published article; it now opens the article.
export const ProbabilityVisualizer = dynamic(
  () => import("@/subjects/mathematics/components/visualizations/ProbabilityVisualizer")
);

export const SlidingPuzzleControls = dynamic(
  () => import("@/components/article-visuals/SlidingPuzzleControls")
);
