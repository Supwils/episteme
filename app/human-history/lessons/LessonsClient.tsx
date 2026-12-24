"use client";

import PageWrapper from "@/subjects/history/components/PageWrapper";

async function loadLessons() {
  const { renderLessons, cleanupLessons } =
    await import("@/subjects/history/page-renderers/lessons");
  return { render: renderLessons, cleanup: cleanupLessons };
}

export default function LessonsClient() {
  return (
    <PageWrapper
      load={loadLessons}
      fallbackHref="/human-history/reading/lessons"
      fallbackLabel="按主题阅读全部历史案例"
    />
  );
}
