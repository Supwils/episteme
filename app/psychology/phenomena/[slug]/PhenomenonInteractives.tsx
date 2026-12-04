"use client";

import dynamic from "next/dynamic";

// Each of these shows on one slug. next/dynamic only splits a chunk when it is
// called from a client module, so importing them from the server page made
// every phenomenon article download them. They still render on the server; the
// placeholder covers the chunk fetch after a client navigation.
function reserving(minHeight: string) {
  return function InteractiveLoading() {
    return (
      <p
        role="status"
        className={`text-fg-muted flex items-center justify-center text-sm ${minHeight}`}
      >
        示意正在载入
      </p>
    );
  };
}

export const AttachmentStyles = dynamic(
  () => import("@/subjects/psychology/components/visualizations/AttachmentStyles"),
  { loading: reserving("min-h-[40rem]") }
);

export const SequenceExperiment = dynamic(
  () => import("@/subjects/psychology/components/visualizations/SequenceExperiment"),
  { loading: reserving("min-h-[27.5rem]") }
);
