"use client";

import dynamic from "next/dynamic";

// Shown on one slug. next/dynamic only splits a chunk when it is called from a
// client module, so importing it from the server page made every phenomenon
// article download it. It still renders on the server; the placeholder covers
// the chunk fetch after a client navigation.
export const AttachmentStyles = dynamic(
  () => import("@/subjects/psychology/components/visualizations/AttachmentStyles"),
  {
    loading: () => (
      <p
        role="status"
        className="text-fg-muted flex min-h-[40rem] items-center justify-center text-sm"
      >
        示意正在载入
      </p>
    ),
  }
);
