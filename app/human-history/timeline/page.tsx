import "../styles/pages/timeline.css";
import type { Metadata } from "next";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import TimelineClient from "./TimelineClient";

export const metadata: Metadata = {
  title: "历史时间线 — 人类历史 — Episteme · 格致",
  description: "从远古到当代的人类历史时间线，浏览重大历史事件",
  openGraph: {
    title: "历史时间线 — 人类历史",
    description: "从远古到当代的人类历史时间线，浏览重大历史事件",
    type: "website",
  },
};

export default function TimelinePage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="human-history"
        title="时间线"
        description="选择时期和地区，或按关键词查找历史事件。点开一条，就地阅读它的详解。"
      />
      <TimelineClient />
    </div>
  );
}
