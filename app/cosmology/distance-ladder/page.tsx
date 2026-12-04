import type { Metadata } from "next";
import Link from "next/link";
import { withCanonicalPath } from "@/lib/article-canonical";
import { CosmicDistanceLadder } from "@/subjects/cosmology/components/visualizations/CosmicDistanceLadder";
import { CosmologicalDistanceLab } from "@/subjects/cosmology/components/visualizations/CosmologicalDistanceLab";

export const metadata: Metadata = withCanonicalPath("/cosmology/distance-ladder", {
  title: "宇宙距离阶梯 — 宇宙学 — Episteme · 格致",
  description:
    "从雷达、视差和标准烛光一路量到红移，比较同一光源的光度距离、角直径距离、共动距离和回溯时间。",
});

export default function CosmicDistancePage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-2xl">
        <Link href="/cosmology" className="text-accent-blue text-sm hover:underline">
          ← 宇宙学
        </Link>
        <h1 className="text-fg-primary mt-4 mb-3 text-4xl font-semibold">宇宙距离阶梯</h1>
        <p className="text-fg-secondary text-[15px] leading-relaxed">
          从太阳系的雷达测距到遥远星系的红移，天文学家靠不同观测量建立距离尺度。在膨胀的宇宙中，亮度与角大小对应不同的距离定义。
        </p>
      </header>
      <CosmologicalDistanceLab />
      <section>
        <h2 className="text-fg-primary mb-3 text-xl font-semibold">各层用什么测量</h2>
        <CosmicDistanceLadder />
      </section>
      <p className="text-fg-secondary flex flex-wrap gap-4 text-sm">
        <Link
          href="/cosmology/knowledge-base/宇宙学观测--hubble-1929-velocity-distance"
          className="text-accent-blue underline underline-offset-4"
        >
          哈勃 1929 年的速度–距离证据
        </Link>
        <a
          href="https://ned.ipac.caltech.edu/level5/Hogg/Hogg_contents.html"
          className="text-accent-blue underline underline-offset-4"
        >
          Hogg 的距离与回溯时间公式
        </a>
      </p>
    </div>
  );
}
