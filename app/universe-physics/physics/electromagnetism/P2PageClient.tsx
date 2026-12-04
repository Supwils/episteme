"use client";

import { useSyncTier } from "@/subjects/physics/hooks/useSyncTier";

export default function P2PageClient() {
  useSyncTier("P2");
  return null;
}
