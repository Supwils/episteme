"use client";

import dynamic from "next/dynamic";

export const AttachmentStyles = dynamic(
  () => import("@/subjects/psychology/components/visualizations/AttachmentStyles")
);

export const SequenceExperiment = dynamic(
  () => import("@/subjects/psychology/components/visualizations/SequenceExperiment")
);
