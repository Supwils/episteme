"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { calendarDateString, millisecondsUntilNextCalendarDay } from "@/lib/calendar-day";
import { isDailyDate } from "@/lib/daily-date";
import { DAILY_REFRESH_HEADER } from "@/lib/daily-refresh";

const RETRY_MS = 30_000;
const REQUEST_TIMEOUT_MS = 15_000;

/** One snapshot owns the date and all its content; clocks are read after hydration. */
export function useDailySnapshot<T extends { date: string }>(
  initial: T,
  endpoint: string,
  acceptsPayload?: (value: unknown) => boolean
) {
  const [baseline, setBaseline] = useState(initial);
  const [snapshot, setSnapshot] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [isDefault, setIsDefault] = useState(true);
  const [ready, setReady] = useState(false);
  const request = useRef<(url: string) => Promise<T | null>>(async () => null);
  if (baseline.date !== initial.date) setBaseline(initial);

  // Keeping the timer and request generation in one lifetime makes an old roll,
  // refresh or unmounted page unable to overwrite a newer date's whole snapshot.
  useEffect(() => {
    let disposed = false;
    let generation = 0;
    let controller: AbortController | undefined;
    let timer: number | undefined;
    let requestTimeout: number | undefined;
    let current = baseline;
    // Some browsers pause their monotonic clock during sleep. Measure elapsed
    // time on both clocks without using the device's date as the server's date.
    const wallStart = Date.now();
    const clockStart = performance.now();
    const elapsed = () => Math.max(performance.now() - clockStart, Date.now() - wallStart);
    let deadline = elapsed();
    let serverDayDeadline: number | undefined;
    let refreshingUntil = 0;
    setSnapshot(baseline);
    setIsDefault(true);
    setLoading(false);

    function schedule(delay: number) {
      window.clearTimeout(timer);
      deadline = elapsed() + delay;
      timer = window.setTimeout(() => {
        if (!document.hidden) void load(endpoint);
      }, delay);
    }

    async function load(url: string): Promise<T | null> {
      const version = ++generation;
      controller?.abort();
      controller = new AbortController();
      const activeController = controller;
      const { signal } = activeController;
      const cancelled = new Promise<never>((_, reject) => {
        signal.addEventListener("abort", () => reject(signal.reason), { once: true });
      });
      window.clearTimeout(requestTimeout);
      const timeout = (requestTimeout = window.setTimeout(
        () => activeController.abort(),
        REQUEST_TIMEOUT_MS
      ));
      setLoading(true);
      try {
        const requestedAt = elapsed();
        refreshingUntil = url === endpoint ? requestedAt + REQUEST_TIMEOUT_MS : 0;
        const pending = (async () => {
          const response = await fetch(url, { cache: "no-store", signal });
          if (!response.ok) throw new Error("Daily snapshot request failed");
          const receivedAt = elapsed();
          const next: T = await response.json();
          return { next, delay: Number(response.headers.get(DAILY_REFRESH_HEADER)), receivedAt };
        })();
        const { next, delay, receivedAt } = await Promise.race([pending, cancelled]);
        if (
          !isDailyDate(next?.date) ||
          !Number.isFinite(delay) ||
          delay <= 0 ||
          delay > 86_400_000 ||
          (acceptsPayload && !acceptsPayload(next))
        )
          throw new Error("Invalid daily snapshot response");
        if (disposed || version !== generation) return null;
        // The server sampled its clock between request and receipt. Keep a known
        // same-day deadline within that window so a skewed device clock cannot win.
        const now = elapsed();
        const serverDeadline = receivedAt + delay;
        const nextDeadline =
          current.date === next.date && deadline > now
            ? Math.max(requestedAt + delay, Math.min(deadline, serverDeadline))
            : serverDeadline;
        current = next;
        serverDayDeadline = nextDeadline;
        setSnapshot(next);
        setIsDefault(url === endpoint);
        schedule(Math.max(0, nextDeadline - now));
        return next;
      } catch {
        if (!disposed && version === generation) {
          const remaining = deadline - elapsed();
          schedule(remaining > 0 ? remaining : RETRY_MS);
        }
        return null;
      } finally {
        window.clearTimeout(timeout);
        if (!disposed && version === generation) {
          refreshingUntil = 0;
          setLoading(false);
        }
      }
    }

    function resume() {
      // Visibility, pageshow and connectivity events can arrive together.
      if (document.hidden || elapsed() < refreshingUntil) return;
      const dayChanged =
        serverDayDeadline === undefined
          ? calendarDateString() !== current.date
          : elapsed() >= serverDayDeadline;
      if (dayChanged || elapsed() >= deadline) {
        // A frozen document can also have its old midnight timer queued.
        window.clearTimeout(timer);
        void load(endpoint);
      }
    }

    request.current = load;
    setReady(true);
    const now = new Date();
    if (calendarDateString(now) !== baseline.date) void load(endpoint);
    else schedule(millisecondsUntilNextCalendarDay(now));
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("pageshow", resume);
    window.addEventListener("online", resume);
    return () => {
      disposed = true;
      generation += 1;
      controller?.abort();
      window.clearTimeout(timer);
      window.clearTimeout(requestTimeout);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("pageshow", resume);
      window.removeEventListener("online", resume);
      request.current = async () => null;
    };
  }, [baseline, endpoint, acceptsPayload]);

  const load = useCallback((url = endpoint) => request.current(url), [endpoint]);
  return { snapshot, loading, isDefault, ready, load };
}
