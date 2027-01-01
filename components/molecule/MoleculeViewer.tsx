"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

// Mol* (molstar) is a multi-MB WebGL library. To keep it entirely OUT of our
// webpack bundle (bundle-check caps any single chunk at 285 KB gzip) AND off
// the initial page load, we (1) self-host a pinned build under /public, and (2)
// only inject it when the user explicitly clicks "view 3D" on a given molecule.
// Self-hosting (rather than a CDN) removes the third-party supply-chain / SRI
// surface and keeps our same-origin CSP strict. The structures themselves are
// real, experimentally-determined coordinates from the RCSB Protein Data Bank.
const MOLSTAR_VERSION = "4.9.0"; // public/vendor/molstar/ — update both together
// Version the URL separately so offline cache entries cannot serve the unpatched viewer.
const MOLSTAR_JS = `/vendor/molstar/molstar.js?v=${MOLSTAR_VERSION}-episteme.1`;
const MOLSTAR_CSS = `/vendor/molstar/molstar.css?v=${MOLSTAR_VERSION}-episteme.1`;

// `molstar` is a CDN-injected UMD global with no bundled types; `any` is the
// honest shape of an untyped runtime global loaded outside the build.
type MolstarGlobal = {
  Viewer: { create: (el: HTMLElement, options: Record<string, unknown>) => Promise<MolstarViewer> };
};
type MolstarViewer = {
  loadPdb: (id: string) => Promise<void>;
  plugin?: { dispose?: () => void };
  dispose?: () => void;
};

// The CSP that allows Mol* (eval + RCSB) is sent only on these routes
// (next.config.ts headers()), and a policy belongs to the document it arrived
// with. A reader who came here by an in-site link from any other route still has
// the strict policy, under which the structure can never load.
const MOLSTAR_POLICY_ROUTES = /^\/(?:medicine|chemistry|molecules)(?:\/|$)/;
const RESUME_KEY = "episteme:molstar-resume";

function documentPolicyAllowsMolstar(): boolean {
  const [navigation] = performance.getEntriesByType("navigation");
  if (!navigation) return true;
  return MOLSTAR_POLICY_ROUTES.test(new URL(navigation.name, location.href).pathname);
}

/** True when a reload of this URL would arrive with the Mol* policy and the current document lacks it. */
function needsDocumentReload(): boolean {
  return MOLSTAR_POLICY_ROUTES.test(location.pathname) && !documentPolicyAllowsMolstar();
}

function takeResumeRequest(pdbId: string): boolean {
  try {
    if (sessionStorage.getItem(RESUME_KEY) !== pdbId) return false;
    sessionStorage.removeItem(RESUME_KEY);
    return true;
  } catch {
    return false;
  }
}

let molstarScript: Promise<MolstarGlobal> | null = null;
let molstarStyles: { element: HTMLLinkElement; ready: Promise<void> } | undefined;

function installedMolstar(): MolstarGlobal | undefined {
  const { molstar } = globalThis as { molstar?: MolstarGlobal };
  return typeof molstar?.Viewer?.create === "function" ? molstar : undefined;
}

function loadMolstarScript(): Promise<MolstarGlobal> {
  const existing = installedMolstar();
  if (existing) return Promise.resolve(existing);
  if (molstarScript) return molstarScript;
  molstarScript = new Promise<MolstarGlobal>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = MOLSTAR_JS;
    script.async = true;
    const fail = (message: string) => {
      script.remove();
      reject(new Error(message));
    };
    script.onload = () => {
      const installed = installedMolstar();
      if (installed) resolve(installed);
      else fail("molstar loaded without a viewer");
    };
    script.onerror = () => fail("molstar load failed");
    document.head.appendChild(script);
  }).finally(() => {
    molstarScript = null;
  });
  return molstarScript;
}

function loadMolstarStyles(): Promise<void> {
  if (molstarStyles?.element.isConnected) return molstarStyles.ready;
  const element = document.createElement("link");
  element.rel = "stylesheet";
  element.href = MOLSTAR_CSS;
  element.dataset.molstar = "true";
  const ready = new Promise<void>((resolve, reject) => {
    element.addEventListener("load", () => resolve(), { once: true });
    element.addEventListener(
      "error",
      () => {
        element.remove();
        reject(new Error("molstar stylesheet load failed"));
      },
      { once: true }
    );
    document.head.appendChild(element);
  });
  molstarStyles = { element, ready };
  return ready;
}

/** Structures with a still of this same Mol* view, shown before the download. */
const POSTERS = new Set(["1BNA", "1EMA", "1HHO", "1IGT", "1LYZ", "1MBN", "4INS", "6VSB"]);

export type MoleculeViewerProps = {
  /** RCSB PDB id, e.g. "1ZNI" (insulin). */
  pdbId: string;
  /** Display name shown on the placeholder, e.g. "胰岛素". */
  title: string;
  /** Viewer height in px (default 360). */
  height?: number;
};

type Status = "idle" | "loading" | "ready" | "error";

function disposeViewer(viewer: MolstarViewer | null): void {
  if (viewer?.plugin?.dispose) viewer.plugin.dispose();
  else viewer?.dispose?.();
}

export function MoleculeViewer({ pdbId, title, height = 360 }: MoleculeViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<MolstarViewer | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  // Viewer.create and loadPdb are slow awaits; the component can unmount
  // mid-flight, and anything created after that has no owner left to dispose it.
  const aliveRef = useRef(true);

  const activate = useCallback(async () => {
    if (status === "loading" || status === "ready") return;
    setStatus("loading");
    if (needsDocumentReload()) {
      // Reload once to pick up this route's policy, then open the same structure.
      try {
        sessionStorage.setItem(RESUME_KEY, pdbId);
      } catch {
        // Storage is unavailable: the reload still fixes the policy; the reader clicks again.
      }
      location.reload();
      return;
    }
    try {
      const [molstar] = await Promise.all([loadMolstarScript(), loadMolstarStyles()]);
      if (!aliveRef.current) return;
      if (!containerRef.current) {
        setStatus("error");
        return;
      }
      const viewer = await molstar.Viewer.create(containerRef.current, {
        layoutIsExpanded: false,
        layoutShowControls: false,
        layoutShowRemoteState: false,
        layoutShowSequence: false,
        layoutShowLog: false,
        layoutShowLeftPanel: false,
        viewportShowExpand: true,
        viewportShowControls: false,
        // The volume catalog eagerly contacts a server outside our CSP. PDB models do not use it.
        disabledExtensions: ["volseg"],
        pdbProvider: "rcsb",
        pixelScale: 1,
      });
      if (!aliveRef.current) {
        disposeViewer(viewer);
        return;
      }
      viewerRef.current = viewer;
      await viewer.loadPdb(pdbId);
      if (!aliveRef.current) return;
      setStatus("ready");
    } catch {
      if (!aliveRef.current) return;
      disposeViewer(viewerRef.current);
      viewerRef.current = null;
      setStatus("error");
    }
  }, [pdbId, status]);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      disposeViewer(viewerRef.current);
      viewerRef.current = null;
    };
  }, []);

  // Checked once per mount: `activate` changes identity with `status`, and a later
  // run would consume the request this same document just stored before reloading.
  const resumeCheckedRef = useRef(false);
  useEffect(() => {
    if (resumeCheckedRef.current) return;
    resumeCheckedRef.current = true;
    if (takeResumeRequest(pdbId)) void activate();
  }, [activate, pdbId]);

  return (
    <figure className="border-border-subtle my-6 overflow-hidden border bg-[#fcfbf9]">
      <div className="relative w-full" style={{ height }}>
        <div
          ref={containerRef}
          className="absolute inset-0"
          role="group"
          aria-label={`${title} 的三维分子结构`}
        />

        {status !== "ready" && (
          <div className="absolute inset-0 flex flex-col items-center justify-end gap-3 p-4 text-center text-[#1e2638]">
            {POSTERS.has(pdbId) && (
              <Image
                src={`/molecule-posters/${pdbId}.webp`}
                alt={`${title}的三维结构`}
                width={520}
                height={520}
                unoptimized
                className="min-h-0 w-auto flex-1 object-contain"
              />
            )}
            <div role="status" className={status === "idle" ? "sr-only" : "text-sm"}>
              {status === "loading" && (
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-block h-3.5 w-3.5 rounded-full border-2 border-[#1e2638]/20 border-t-[#1e2638] motion-safe:animate-spin"
                  />
                  正在从 RCSB 蛋白质数据库加载真实结构…
                </div>
              )}
              {status === "error" && (
                <p>
                  加载失败。可直接在{" "}
                  <a
                    href={`https://www.rcsb.org/structure/${pdbId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    RCSB PDB
                  </a>{" "}
                  查看。
                </p>
              )}
            </div>
            <button
              type="button"
              data-script-only
              aria-disabled={status === "loading" || undefined}
              onClick={activate}
              className="min-h-11 border border-[#1e2638] px-4 text-sm font-semibold transition-colors hover:bg-[#1e2638] hover:text-white aria-disabled:cursor-wait aria-disabled:opacity-60"
            >
              {status === "error" ? "重试" : "查看 3D 结构"}
            </button>
          </div>
        )}
      </div>
      <figcaption className="bg-bg-panel border-border-subtle text-fg-muted border-t px-4 py-2 text-xs">
        实验测定的三维结构 · 数据来自{" "}
        <a href={`https://www.rcsb.org/structure/${pdbId}`} className="underline">
          RCSB Protein Data Bank（PDB {pdbId}）
        </a>{" "}
        · 由 Mol* 渲染
      </figcaption>
    </figure>
  );
}
