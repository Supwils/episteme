"use client";

import PageWrapper from "@/subjects/history/components/PageWrapper";

async function loadScholarly() {
  const { renderScholarly, cleanupScholarly } =
    await import("@/subjects/history/page-renderers/scholarly");
  return { render: renderScholarly, cleanup: cleanupScholarly };
}

export default function ScholarlyClient() {
  return (
    <PageWrapper
      load={loadScholarly}
      title="深度讲稿"
      fallbackHref="/human-history/knowledge"
      fallbackLabel="浏览历史知识库"
    />
  );
}
