import type { Metadata } from "next";
import Link from "next/link";
import { withCanonicalPath } from "@/lib/article-canonical";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import { CosmicDistanceLadder } from "@/subjects/cosmology/components/visualizations/CosmicDistanceLadder";
import { CosmologicalDistanceLab } from "@/subjects/cosmology/components/visualizations/CosmologicalDistanceLab";

export const metadata: Metadata = withCanonicalPath("/cosmology/distance-ladder", {
  title: "宇宙距离阶梯 — 宇宙学 — Episteme · 格致",
  description:
    "从雷达、视差和标准烛光一路量到红移，比较同一光源的光度距离、角直径距离、共动距离和回溯时间。",
});

export default function CosmicDistancePage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="cosmology"
        title="宇宙距离阶梯"
        description="太阳系里用雷达测距，遥远的星系靠红移，中间每一段都有各自的办法。宇宙在膨胀，按亮度算出的距离和按角大小算出的距离并不相同。"
        actions={
          <CatalogAction href="/cosmology/knowledge-base/宇宙学观测--宇宙距离阶梯">
            阅读专题文章
          </CatalogAction>
        }
      />
      <div className="space-y-8">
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
    </div>
  );
}
