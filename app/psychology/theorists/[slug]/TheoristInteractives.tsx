"use client";

import dynamic from "next/dynamic";

export const MaslowHierarchy = dynamic(() =>
  import("@/subjects/psychology/components/visualizations/MaslowHierarchy").then(
    (module) => module.MaslowHierarchy
  )
);
