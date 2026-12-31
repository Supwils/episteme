import type { Metadata } from "next";
import Link from "next/link";
import { withCanonicalPath } from "@/lib/article-canonical";
import { summitOverview } from "@/lib/summit-catalog";
import { buildSummitModel } from "@/lib/summit-model";
import summitRevision from "@/generated/summit-revision.json";
import { SummitOverview } from "./SummitDirectory";
import { SummitPlan } from "./SummitPlan";
import { SummitStage } from "./SummitStage";
import "./summit.css";

export const metadata: Metadata = withCanonicalPath("/knowledge-summit", {
  title: "格致山 — Episteme · 格致",
  description:
    "二十二个学科铺成一座山。山脚是直觉启蒙，山顶是综合前沿。从上往下看，它就是首页的星盘。",
});

export default function KnowledgeSummitPage() {
  const model = buildSummitModel();
  return (
    <article className="summit">
      <header className="summit-header">
        <h1>格致山</h1>
        <p>
          全站文章堆成了一座山：二十二个学科围成一圈，越往山顶，内容越深。每个点是一篇文章，拖动可以转动，点一下就能打开。
        </p>
        <p>
          想看文章之间怎样互相联系，可以打开
          <Link href="/knowledge-graph" className="underline underline-offset-4">
            知识图谱
          </Link>
          。
        </p>
      </header>
      <SummitStage revision={summitRevision}>
        <SummitPlan beacons={model.beacons} />
      </SummitStage>
      <SummitOverview groups={summitOverview()} beacons={model.beacons} />
    </article>
  );
}
