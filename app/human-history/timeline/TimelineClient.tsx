"use client";

import PageWrapper from "@/subjects/history/components/PageWrapper";

async function loadTimeline() {
  const { renderTimeline, cleanupTimeline } =
    await import("@/subjects/history/page-renderers/timeline");
  return { render: renderTimeline, cleanup: cleanupTimeline };
}

export default function TimelineClient() {
  return (
    <PageWrapper
      load={loadTimeline}
      fallbackHref="/human-history/eras/prehistoric"
      fallbackLabel="从远古时期开始，按时代阅读历史事件"
    />
  );
}
