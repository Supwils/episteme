import "../styles/pages/scholarly.css";
import type { Metadata } from "next";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import ScholarlyClient from "./ScholarlyClient";

export const metadata: Metadata = {
  title: "深度讲稿 — 人类历史 — Episteme · 格致",
  description: "学术级历史深度讲稿，严谨考据的历史分析",
  openGraph: {
    title: "深度讲稿 — 人类历史",
    description: "学术级历史深度讲稿，严谨考据的历史分析",
    type: "website",
  },
};

export default function ScholarlyPage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="human-history"
        title="深度讲稿"
        description="历史讲稿按主题分节，附事实卡、引言和参考资料。"
      />
      <ScholarlyClient />
    </div>
  );
}
