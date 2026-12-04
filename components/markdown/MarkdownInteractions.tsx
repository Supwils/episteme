"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { LinkPreview } from "@/lib/link-preview-shards";
import { loadLinkPreviews } from "@/lib/link-preview-client";
import { getReadingScrollContainer } from "@/lib/scroll-frame";
import { LazySeal } from "@/components/design/LazySeal";
import { DOMAIN_SEALS, isSealDomain } from "@/lib/design/seals";
import { lockElementScroll } from "@/components/interaction/scroll-lock";
import { useModalDialog } from "@/components/interaction/useModalDialog";
import { sectionDomain } from "@/components/search/section-domain";

/** Preview shards name a few domains by their legacy keys (physics, history). */
function domainName(key: string): string {
  const domain = sectionDomain(key);
  return isSealDomain(domain) ? DOMAIN_SEALS[domain].name : key;
}

const MARGIN_MIN_VIEWPORT = 1280;
const MARGIN_GAP = 24;
const MARGIN_CARD_WIDTH = 256;
const PREVIEW_VIEWPORT_GAP = 12;
const POINTER_TOLERANCE = 12;

type PreviewPlacement = { left: number; top: number } | { left: number; width: number };

/**
 * On wide screens the preview sits in the page margin beside the paragraph
 * that holds the link (T-DESIGN-06c) instead of dropping over the text below.
 * Coordinates are relative to the link's own positioned wrapper.
 */
function placePreview(anchor: HTMLElement, allowMargin: boolean): PreviewPlacement {
  const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
  const own = anchor.getBoundingClientRect();
  if (allowMargin && viewportWidth >= MARGIN_MIN_VIEWPORT) {
    const surface = anchor.closest(".article-reading-surface");
    const column = surface?.getBoundingClientRect();
    if (column && column.right + MARGIN_GAP + MARGIN_CARD_WIDTH <= viewportWidth) {
      const block = (anchor.closest("p, li") ?? anchor).getBoundingClientRect();
      return { left: column.right - own.left + MARGIN_GAP, top: block.top - own.top };
    }
  }
  const rootFontSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const width = Math.min(20 * rootFontSize, viewportWidth * 0.8);
  const rightmostLeft = viewportWidth - PREVIEW_VIEWPORT_GAP - width;
  const left = Math.max(PREVIEW_VIEWPORT_GAP, Math.min(own.left, rightmostLeft));
  return { left: left - own.left, width };
}

function alongPreviewPath(
  start: MouseEvent,
  move: MouseEvent,
  target: DOMRect,
  horizontal: boolean
) {
  const primaryStart = horizontal ? start.clientX : start.clientY;
  const secondaryStart = horizontal ? start.clientY : start.clientX;
  const primaryMove = horizontal ? move.clientX : move.clientY;
  const secondaryMove = horizontal ? move.clientY : move.clientX;
  const low = horizontal ? target.left : target.top;
  const high = horizontal ? target.right : target.bottom;
  const nearEdge = primaryStart < low ? low : high;
  const distance = nearEdge - primaryStart;
  if (distance === 0) return false;
  const progress = (primaryMove - primaryStart) / distance;
  if (progress < 0 || progress > 1) return false;

  const min = horizontal ? target.top : target.left;
  const max = horizontal ? target.bottom : target.right;
  const lower = secondaryStart + progress * (min - secondaryStart);
  const upper = secondaryStart + progress * (max - secondaryStart);
  return secondaryMove >= lower - POINTER_TOLERANCE && secondaryMove <= upper + POINTER_TOLERANCE;
}

export { MarkdownCodeBlock } from "./MarkdownCodeBlock";

export function WikiLinkPreview({ href, label }: { href: string; label: string }) {
  const [preview, setPreview] = useState<LinkPreview | null>(null);
  const [open, setOpen] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [pending, setPending] = useState(false);
  const [placement, setPlacement] = useState<PreviewPlacement | null>(null);
  const previewId = useId();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const previewRef = useRef<HTMLSpanElement>(null);
  const transitCleanup = useRef<(() => void) | null>(null);
  const requestVersion = useRef(0);

  const stopTransit = useCallback(() => {
    transitCleanup.current?.();
    transitCleanup.current = null;
  }, []);

  const cancelPending = useCallback(() => {
    requestVersion.current += 1;
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  }, []);
  const hide = useCallback(() => {
    stopTransit();
    cancelPending();
    setPending(false);
    setOpen(false);
  }, [cancelPending, stopTransit]);

  useEffect(() => {
    hide();
    return () => {
      cancelPending();
      stopTransit();
    };
  }, [href, hide, cancelPending, stopTransit]);

  // Touch devices have no hover, so the tooltip was unreachable there: a tap
  // used to navigate immediately. On coarse pointers the first tap opens the
  // preview card (with its own "go" link), the second tap navigates.
  useEffect(() => {
    setIsTouch(window.matchMedia("(hover: none)").matches);
  }, []);

  useEffect(() => {
    if (!isTouch || (!open && !pending)) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        hide();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, isTouch, pending, hide]);

  useEffect(() => {
    if (!pending && (!open || !preview)) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const restoreFocus =
        isTouch && document.getElementById(previewId)?.contains(document.activeElement);
      hide();
      if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [hide, isTouch, open, pending, preview, previewId]);

  useEffect(() => {
    if (!open || !preview) return;
    const onResize = () => {
      if (rootRef.current) setPlacement(placePreview(rootRef.current, !isTouch));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isTouch, open, preview]);

  const reveal = useCallback(
    (version: number) => {
      void loadLinkPreviews(href).then((previews) => {
        // Shard requests are shared; invalidate this interaction, not the fetch.
        if (version !== requestVersion.current) return;
        setPreview(previews[href] ?? null);
        if (rootRef.current) setPlacement(placePreview(rootRef.current, !isTouch));
        setPending(false);
        setOpen(true);
      });
    },
    [href, isTouch]
  );

  const show = useCallback(() => {
    stopTransit();
    if (open && preview) return;
    cancelPending();
    setPending(true);
    const version = requestVersion.current;
    timer.current = setTimeout(() => {
      timer.current = null;
      reveal(version);
    }, 200);
  }, [cancelPending, open, preview, reveal, stopTransit]);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      if (!isTouch || open || e.detail === 0 || e.button !== 0) return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (pending) {
        hide();
        return;
      }
      e.preventDefault();
      cancelPending();
      setPending(true);
      reveal(requestVersion.current);
    },
    [isTouch, open, pending, hide, cancelPending, reveal]
  );

  const inMargin = placement !== null && "top" in placement;
  const hasPreview = Boolean(open && preview);

  function leavePreview(event: React.MouseEvent<HTMLSpanElement>) {
    if (document.activeElement === triggerRef.current && hasPreview) return;
    const root = rootRef.current;
    const panel = previewRef.current;
    if (!root || !panel) {
      hide();
      return;
    }
    const cameFromPanel = event.target instanceof Node && panel.contains(event.target);
    const target = (cameFromPanel ? triggerRef.current : panel)?.getBoundingClientRect();
    const source = (cameFromPanel ? panel : triggerRef.current)?.getBoundingClientRect();
    const nextLink =
      event.relatedTarget instanceof Element && event.relatedTarget.closest("a[href]");
    if (!target || !source || (nextLink && !root.contains(nextLink))) {
      hide();
      return;
    }

    const start = event.nativeEvent;
    const movingAway = inMargin
      ? target.left >= source.right
        ? start.clientX < source.left
        : start.clientX > source.right
      : start.clientY < source.top;
    if (movingAway) {
      hide();
      return;
    }

    const track = (move: MouseEvent) => {
      if (move.target instanceof Node && root.contains(move.target)) {
        stopTransit();
        return;
      }
      const otherLink = move.target instanceof Element && move.target.closest("a[href]");
      // In the text column, track the panel geometrically so links beneath it keep their hit targets.
      const insideBelow =
        !inMargin &&
        move.clientX >= target.left &&
        move.clientX <= target.right &&
        move.clientY >= target.top &&
        move.clientY <= target.bottom;
      if (otherLink || (!insideBelow && !alongPreviewPath(start, move, target, inMargin))) hide();
    };
    // Observe the pointer in the gap without placing a transparent layer over the article.
    stopTransit();
    window.addEventListener("mousemove", track, { passive: true });
    window.addEventListener("scroll", hide, { capture: true, passive: true });
    window.addEventListener("blur", hide);
    window.addEventListener("resize", hide);
    document.documentElement.addEventListener("mouseleave", hide);
    transitCleanup.current = () => {
      window.removeEventListener("mousemove", track);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("blur", hide);
      window.removeEventListener("resize", hide);
      document.documentElement.removeEventListener("mouseleave", hide);
    };
  }

  return (
    <span
      ref={rootRef}
      className="relative inline-block"
      onMouseEnter={isTouch ? undefined : show}
      onMouseLeave={isTouch ? undefined : leavePreview}
    >
      <Link
        ref={triggerRef}
        href={href}
        onFocus={isTouch ? undefined : show}
        onBlur={isTouch ? undefined : hide}
        onClick={handleClick}
        aria-expanded={isTouch ? hasPreview : undefined}
        aria-controls={isTouch && hasPreview ? previewId : undefined}
        aria-describedby={!isTouch && hasPreview ? previewId : undefined}
        className="text-accent-gold font-medium underline decoration-dotted decoration-from-font underline-offset-2 transition-opacity hover:opacity-80"
      >
        {label}
      </Link>
      {open && preview ? (
        <span
          ref={previewRef}
          id={previewId}
          role={isTouch ? "group" : "tooltip"}
          aria-label={isTouch ? `${label}的阅读预览` : undefined}
          data-placement={inMargin ? "margin" : "below"}
          className={`wiki-preview border-border-subtle bg-bg-elevated/95 absolute z-50 block rounded-lg border p-3 text-left shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl ${
            inMargin ? "w-64" : "top-full mt-1.5"
          } ${inMargin || isTouch ? "pointer-events-auto" : "pointer-events-none"}`}
          style={placement ?? undefined}
        >
          <span className="text-fg-muted mb-1.5 flex items-center gap-1.5 text-[11px]">
            <LazySeal domain={sectionDomain(preview.d)} size={16} />
            {domainName(preview.d)}
          </span>
          <span className="text-fg-primary font-display mb-1 block text-[14px] leading-snug font-semibold">
            {preview.t}
          </span>
          {preview.e ? (
            <span className="text-fg-secondary block text-[12px] leading-relaxed">{preview.e}</span>
          ) : null}
          {isTouch ? (
            <Link
              href={href}
              className="text-accent-gold mt-2 inline-block text-[12px] font-medium underline underline-offset-2"
            >
              前往阅读 →
            </Link>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}

export function MarkdownZoomableImage({
  src,
  alt,
  accentColor,
}: {
  src: string;
  alt: string;
  accentColor: string;
}) {
  const [zoomed, setZoomed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useModalDialog(zoomed, dialogRef, { initialFocusRef: closeRef, returnFocusRef: triggerRef });
  useEffect(() => {
    if (!zoomed) return;
    const container = getReadingScrollContainer(triggerRef.current);
    if (container) return lockElementScroll(container);
  }, [zoomed]);

  return (
    <>
      <figure className="my-8">
        <button
          ref={triggerRef}
          type="button"
          aria-label={alt ? `放大图片：${alt}` : "放大图片"}
          onClick={() => setZoomed(true)}
          className="group/img border-border-faint hover:border-border-subtle relative block w-full cursor-zoom-in overflow-hidden rounded-lg border transition-all"
        >
          {/* Authored Markdown may reference external hosts that are not safe to whitelist globally. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="w-full transition-transform duration-300 group-hover/img:scale-[1.02]"
          />
          <span
            className="bg-bg-panel/80 absolute right-2 bottom-2 rounded-md px-2 py-1 font-mono text-[10px] tracking-wider uppercase opacity-0 backdrop-blur-sm transition-opacity group-hover/img:opacity-100"
            style={{ color: accentColor }}
          >
            点击放大
          </span>
        </button>
        {alt ? (
          <figcaption className="text-fg-muted mt-2 text-center text-sm">{alt}</figcaption>
        ) : null}
      </figure>
      {zoomed ? (
        <dialog
          ref={dialogRef}
          className="fixed inset-0 z-[500] m-0 flex h-screen max-h-none w-screen max-w-none cursor-zoom-out items-center justify-center border-0 bg-black/80 p-8 backdrop-blur-sm"
          onClick={() => setZoomed(false)}
          onCancel={(event) => {
            event.preventDefault();
            setZoomed(false);
          }}
          aria-modal="true"
          aria-label={alt || "图片预览"}
        >
          <button
            ref={closeRef}
            type="button"
            aria-label="关闭图片预览"
            onClick={() => setZoomed(false)}
            className="absolute top-4 right-4 rounded-lg bg-black/60 px-4 py-2 text-white"
          >
            关闭
          </button>
          {/* The zoom target preserves the authored source without a broad remotePatterns policy. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
          />
        </dialog>
      ) : null}
    </>
  );
}
