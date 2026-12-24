"use client";

import { DomainError } from "@/components/domain/DomainError";

export default function TierError({ reset }: { error: Error; reset: () => void }) {
  return <DomainError homeHref="/cosmology" homeLabel="宇宙学" reset={reset} />;
}
