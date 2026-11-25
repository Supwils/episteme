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
      title="历史启示"
      fallbackHref="/human-history/knowledge"
      fallbackLabel="浏览历史知识库"
    />
  );
}
