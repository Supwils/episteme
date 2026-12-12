"use client";

import dynamic from "next/dynamic";

const GDPChart = dynamic(() =>
  import("@/subjects/economics/components/visualizations/GDPChart").then(
    (module) => module.GDPChart
  )
);

export function GDPChartSection() {
  return (
    <section className="my-10">
      <GDPChart />
    </section>
  );
}
