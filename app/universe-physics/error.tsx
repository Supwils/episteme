"use client";

import { DomainError } from "@/components/domain/DomainError";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  // React.lazy keeps a rejected module promise for the lifetime of the document.
  const reload =
    error.name === "ChunkLoadError" ||
    /failed to load chunk|loading chunk .* failed|dynamically imported module|importing a module script failed/i.test(
      error.message
    );
  return (
    <DomainError
      reloadOnRetry={reload}
      homeHref="/universe-physics"
      homeLabel="物理学"
      reset={reset}
    />
  );
}
