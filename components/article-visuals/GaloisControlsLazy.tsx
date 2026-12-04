"use client";

import dynamic from "next/dynamic";

// The figure shows on one mathematics article. next/dynamic only splits a
// chunk when it is called from a client module; called from the server figure
// it put the controls in every concept article's JS. They still render on the
// server; the placeholder covers the chunk fetch after a client navigation.
export const GaloisControls = dynamic(() => import("./GaloisControls"), {
  loading: () => (
    <p
      role="status"
      className="text-fg-muted flex min-h-[9rem] items-center justify-center text-sm"
    >
      示意正在载入
    </p>
  ),
});
