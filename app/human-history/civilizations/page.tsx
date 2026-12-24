import "../styles/pages/civilizations.css";
import type { Metadata } from "next";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import { HistoryVisualization } from "../components/HistoryVisualization";
import CivilizationsClient from "./CivilizationsClient";

export const metadata: Metadata = {
  title: "文明对比 — 人类历史 — Episteme · 格致",
  description:
    "通过六维雷达图对比人类历史上最伟大的文明：罗马、汉朝、波斯、埃及、玛雅、蒙古、奥斯曼、大英帝国",
  openGraph: {
    title: "文明对比 — 人类历史",
    description: "通过六维雷达图对比人类历史上最伟大的文明",
    type: "website",
  },
};

export default function CivilizationsPage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="human-history"
        title="文明对比"
        description="最多选择三个文明，用雷达图对照它们的军事、经济、文化、技术、疆域和存续时长。"
      />
      <HistoryVisualization view="civilizations">
        <CivilizationsClient />
      </HistoryVisualization>
    </div>
  );
}
