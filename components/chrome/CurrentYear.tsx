"use client";

import { useSyncExternalStore } from "react";

const subscribeNever = () => () => {};

/**
 * The reader's year. Cached HTML can come from an earlier one, and
 * suppressHydrationWarning silences that mismatch without correcting the text,
 * so the new key replaces the span right after hydration.
 */
export function CurrentYear() {
  const hydrated = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  );
  return (
    <span key={hydrated ? "live" : "html"} suppressHydrationWarning>
      {new Date().getFullYear()}
    </span>
  );
}
