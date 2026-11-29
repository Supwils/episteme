"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { CURIOSITY_SUBJECTS, type CuriositySubject } from "@/lib/curiosities";

export type WallFilter = CuriositySubject | "all" | "cross-domain";
export type WallView = { filter: WallFilter; seed: number | null; reader: string | null };

export function writeWallView(view: WallView, anchor?: string, push = false) {
  const url = new URL(window.location.href);
  if (view.filter === "all") url.searchParams.delete("filter");
  else url.searchParams.set("filter", view.filter);
  if (view.seed === null) url.searchParams.delete("mix");
  else url.searchParams.set("mix", String(view.seed));
  if (view.reader === null) {
    if (url.searchParams.get("view") === "one") url.searchParams.delete("view");
    if (url.hash.startsWith("#curiosity-")) url.hash = "";
  } else {
    url.searchParams.set("view", "one");
    url.hash = view.reader;
  }
  if (anchor) url.hash = anchor;
  if (url.href === window.location.href) return;
  if (push) window.history.pushState(null, "", url);
  else window.history.replaceState(null, "", url);
}

export function CuriosityFilterSync({
  initialFilter,
  onChange,
}: {
  initialFilter: WallFilter;
  onChange(view: WallView): void;
}) {
  const search = useSearchParams().toString();
  const sawFilter = useRef(false);
  useEffect(() => {
    function restore() {
      const url = new URL(window.location.href);
      const raw = url.searchParams.get("filter");
      if (raw !== null) sawFilter.current = true;
      const filter =
        raw === "cross-domain"
          ? raw
          : raw !== null && Object.hasOwn(CURIOSITY_SUBJECTS, raw)
            ? (raw as CuriositySubject)
            : sawFilter.current
              ? "all"
              : initialFilter;
      const mix = url.searchParams.get("mix");
      const seed = mix && /^\d{1,10}$/.test(mix) && Number(mix) <= 0xffffffff ? Number(mix) : null;
      const reader = url.searchParams.get("view") === "one" ? url.hash.slice(1) : null;
      onChange({ filter, seed, reader });
    }
    restore();
    window.addEventListener("hashchange", restore);
    window.addEventListener("popstate", restore);
    return () => {
      window.removeEventListener("hashchange", restore);
      window.removeEventListener("popstate", restore);
    };
  }, [search, initialFilter, onChange]);
  return null;
}
