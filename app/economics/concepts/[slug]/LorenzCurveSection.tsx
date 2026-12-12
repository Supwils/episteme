"use client";

import dynamic from "next/dynamic";

const LorenzCurve = dynamic(() =>
  import("@/subjects/economics/components/visualizations/LorenzCurve").then(
    (module) => module.LorenzCurve
  )
);

export function LorenzCurveSection() {
  return (
    <section className="my-10">
      <LorenzCurve />
    </section>
  );
}
