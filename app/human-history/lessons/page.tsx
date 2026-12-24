import "../styles/pages/lessons.css";
import type { Metadata } from "next";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import LessonsClient from "./LessonsClient";

export const metadata: Metadata = {
  title: "历史启示 — 人类历史 — Episteme · 格致",
  description: "从历史中汲取智慧，探索关键历史事件的深层启示",
  openGraph: {
    title: "历史启示 — 人类历史",
    description: "从历史中汲取智慧，探索关键历史事件的深层启示",
    type: "website",
  },
};

export default function LessonsPage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="human-history"
        title="历史启示"
        description="按主题比较不同时代的案例：帝国怎样兴衰，技术怎样改变社会，民主在什么情况下变得脆弱。"
        actions={<CatalogAction href="/human-history/scholarly">深度讲稿</CatalogAction>}
      />
      <LessonsClient />
    </div>
  );
}
