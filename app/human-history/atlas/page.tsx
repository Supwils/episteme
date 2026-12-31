import "../styles/pages/atlas.css";
import type { Metadata } from "next";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import { ATLAS_ERAS } from "@/content/human-history/data/atlas-content";
import { HistoryAtlas } from "@/subjects/history/components/atlas/HistoryAtlas";
import { HistoryVisualization } from "../components/HistoryVisualization";

const DESCRIPTION = "把人类历史排成一张时代与主题的总表，点选一个主题，按场景读它的经过";

export const metadata: Metadata = {
  title: "历史图谱 — 人类历史 — Episteme · 格致",
  description: DESCRIPTION,
  openGraph: { title: "历史图谱 — 人类历史", description: DESCRIPTION, type: "website" },
};

export default function AtlasPage() {
  const topicCount = ATLAS_ERAS.reduce((sum, era) => sum + era.topics.length, 0);
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="human-history"
        title="历史图谱"
        description={`${ATLAS_ERAS.length} 个时代、${topicCount} 个主题，每个主题分成几个场景来讲。选一个主题，从头读起。`}
      />
      <HistoryVisualization view="atlas">
        <HistoryAtlas />
      </HistoryVisualization>
    </div>
  );
}
