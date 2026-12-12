// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createKnowledgeSection } from "@/lib/knowledge-domain";
import { MoleculeViewer } from "../MoleculeViewer";

let scripts: HTMLScriptElement[];
let stylesheets: HTMLLinkElement[];
let holdStylesheet: boolean;

beforeEach(() => {
  scripts = [];
  stylesheets = [];
  holdStylesheet = false;
  const append = document.head.appendChild.bind(document.head);
  vi.spyOn(document.head, "appendChild").mockImplementation((node) => {
    if (
      node instanceof HTMLScriptElement &&
      node.getAttribute("src")?.startsWith("/vendor/molstar/molstar.js")
    ) {
      node.removeAttribute("src");
      scripts.push(node);
    }
    if (
      node instanceof HTMLLinkElement &&
      node.getAttribute("href")?.startsWith("/vendor/molstar/molstar.css")
    ) {
      node.removeAttribute("href");
      stylesheets.push(node);
      if (!holdStylesheet) queueMicrotask(() => node.dispatchEvent(new Event("load")));
    }
    return append(node);
  });
});

afterEach(() => {
  cleanup();
  for (const asset of [...scripts, ...stylesheets]) asset.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  sessionStorage.clear();
  delete (globalThis as { molstar?: unknown }).molstar;
});

/** Pretends the document was first loaded at `loadedAt` and soft-navigated to `current`. */
function stubDocument(loadedAt: string, current: string) {
  const reload = vi.fn();
  vi.spyOn(performance, "getEntriesByType").mockReturnValue([
    { name: `https://episteme.test${loadedAt}` } as PerformanceEntry,
  ]);
  vi.stubGlobal("location", {
    href: `https://episteme.test${current}`,
    pathname: current,
    reload,
  });
  return reload;
}

describe("MoleculeViewer", () => {
  it("reloads once when the document arrived under a policy that blocks Mol*", async () => {
    const create = vi.fn();
    (globalThis as { molstar?: unknown }).molstar = { Viewer: { create } };
    const reload = stubDocument("/", "/molecules");

    render(<MoleculeViewer pdbId="1MBN" title="肌红蛋白" />);
    await act(async () => fireEvent.click(screen.getByRole("button", { name: /查看 3D 结构/ })));

    expect(reload).toHaveBeenCalledTimes(1);
    expect(create).not.toHaveBeenCalled();
    expect(sessionStorage.getItem("episteme:molstar-resume")).toBe("1MBN");
  });

  it("opens the requested structure after that reload, and only that one", async () => {
    const viewer = { loadPdb: vi.fn(() => Promise.resolve()), dispose: vi.fn() };
    const create = vi.fn().mockResolvedValue(viewer);
    (globalThis as { molstar?: unknown }).molstar = { Viewer: { create } };
    const reload = stubDocument("/molecules", "/molecules");
    sessionStorage.setItem("episteme:molstar-resume", "1MBN");

    await act(async () => {
      render(
        <>
          <MoleculeViewer pdbId="1ZNI" title="胰岛素" />
          <MoleculeViewer pdbId="1MBN" title="肌红蛋白" />
        </>
      );
    });

    await vi.waitFor(() => expect(viewer.loadPdb).toHaveBeenCalledWith("1MBN"));
    expect(create).toHaveBeenCalledTimes(1);
    expect(reload).not.toHaveBeenCalled();
    expect(sessionStorage.getItem("episteme:molstar-resume")).toBeNull();
  });

  it("loads in place when the document already carries the Mol* policy", async () => {
    const viewer = { loadPdb: vi.fn(() => Promise.resolve()), dispose: vi.fn() };
    const create = vi.fn().mockResolvedValue(viewer);
    (globalThis as { molstar?: unknown }).molstar = { Viewer: { create } };
    const reload = stubDocument("/chemistry/substances/proteins-chemistry", "/molecules");

    render(<MoleculeViewer pdbId="1MBN" title="肌红蛋白" />);
    await act(async () => fireEvent.click(screen.getByRole("button", { name: /查看 3D 结构/ })));

    await vi.waitFor(() => expect(viewer.loadPdb).toHaveBeenCalledWith("1MBN"));
    expect(reload).not.toHaveBeenCalled();
  });

  it("keeps the same button focused through loading and a failed load", async () => {
    const article = createKnowledgeSection("chemistry", "substances").getBySlug(
      "proteins-chemistry"
    )!;
    let fail!: (error: Error) => void;
    const create = vi.fn(() => new Promise<never>((_, reject) => (fail = reject)));
    (globalThis as { molstar?: unknown }).molstar = {
      Viewer: { create },
    };
    render(
      <>
        <MoleculeViewer pdbId={article.molecule!} title={article.title} />
        <button type="button">继续阅读</button>
      </>
    );
    const trigger = screen.getByRole("button", { name: /查看 3D 结构/ });
    const status = screen.getByRole("status");
    expect(status.textContent).toBe("");
    trigger.focus();
    await act(async () => fireEvent.click(trigger));
    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute("aria-disabled")).toBe("true");
    expect(status.textContent).toContain("正在从 RCSB");
    await act(async () => fireEvent.click(trigger));
    expect(create).toHaveBeenCalledTimes(1);

    await act(async () => fail(new Error("offline")));
    expect(screen.getByRole("button", { name: "重试" })).toBe(trigger);
    expect(document.activeElement).toBe(trigger);
    expect(trigger.hasAttribute("aria-disabled")).toBe(false);
    expect(status.textContent).toContain("加载失败");
    expect(screen.getByRole("link", { name: "RCSB PDB" }).getAttribute("href")).toBe(
      "https://www.rcsb.org/structure/1MBN"
    );

    await act(async () => fireEvent.click(trigger));
    const outside = screen.getByRole("button", { name: "继续阅读" });
    outside.focus();
    await act(async () => fail(new Error("still offline")));
    expect(document.activeElement).toBe(outside);
  });

  it("disposes the failed viewer before a retry creates another", async () => {
    const first = { loadPdb: () => Promise.reject(new Error("404")), dispose: vi.fn() };
    const second = { loadPdb: () => Promise.resolve(), dispose: vi.fn() };
    const create = vi.fn().mockResolvedValueOnce(first).mockResolvedValueOnce(second);
    (globalThis as { molstar?: unknown }).molstar = { Viewer: { create } };

    render(<MoleculeViewer pdbId="1ZNI" title="胰岛素" />);
    fireEvent.click(screen.getByRole("button", { name: /查看 3D 结构/ }));
    const retry = await screen.findByRole("button", { name: "重试" });
    expect(first.dispose).toHaveBeenCalledTimes(1);
    await act(async () => fireEvent.click(retry));

    await vi.waitFor(() => expect(create).toHaveBeenCalledTimes(2));
    expect(first.dispose).toHaveBeenCalledTimes(1);
    expect(second.dispose).not.toHaveBeenCalled();
  });

  it("disposes a viewer that finishes creating after unmount", async () => {
    const viewer = { loadPdb: vi.fn(() => Promise.resolve()), dispose: vi.fn() };
    let finishCreate: (v: typeof viewer) => void = () => {};
    const create = vi.fn(() => new Promise<typeof viewer>((resolve) => (finishCreate = resolve)));
    (globalThis as { molstar?: unknown }).molstar = { Viewer: { create } };

    const { unmount } = render(<MoleculeViewer pdbId="1ZNI" title="胰岛素" />);
    fireEvent.click(screen.getByRole("button", { name: /查看 3D 结构/ }));
    await vi.waitFor(() => expect(create).toHaveBeenCalled());
    unmount();
    await act(async () => finishCreate(viewer));

    expect(viewer.dispose).toHaveBeenCalledTimes(1);
    expect(viewer.loadPdb).not.toHaveBeenCalled();
  });

  it("retries when the script loads without an installed viewer", async () => {
    render(<MoleculeViewer pdbId="1ZNI" title="胰岛素" />);
    fireEvent.click(screen.getByRole("button", { name: /查看 3D 结构/ }));
    const broken = scripts[0]!;
    await act(async () => broken.dispatchEvent(new Event("load")));
    fireEvent.click(await screen.findByRole("button", { name: "重试" }));

    expect(scripts).toHaveLength(2);
    expect(broken.isConnected).toBe(false);
    const replacement = scripts[1]!;
    const loadPdb = vi.fn().mockResolvedValue(undefined);
    (globalThis as { molstar?: unknown }).molstar = {
      Viewer: { create: vi.fn().mockResolvedValue({ loadPdb }) },
    };
    await act(async () => replacement.dispatchEvent(new Event("load")));
    expect(loadPdb).toHaveBeenCalledWith("1ZNI");
    expect(screen.queryByRole("button", { name: "重试" })).toBeNull();
    expect(screen.queryByText(/正在从 RCSB/)).toBeNull();
  });

  it("waits for styles, then retries a failed stylesheet without reloading the script", async () => {
    holdStylesheet = true;
    const loadPdb = vi.fn().mockResolvedValue(undefined);
    const create = vi.fn().mockResolvedValue({ loadPdb });
    render(<MoleculeViewer pdbId="1ZNI" title="胰岛素" />);
    fireEvent.click(screen.getByRole("button", { name: /查看 3D 结构/ }));

    (globalThis as { molstar?: unknown }).molstar = { Viewer: { create } };
    await act(async () => scripts[0]!.dispatchEvent(new Event("load")));
    expect(create).not.toHaveBeenCalled();

    const failedStyles = stylesheets[0]!;
    await act(async () => failedStyles.dispatchEvent(new Event("error")));
    expect(failedStyles.isConnected).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "重试" }));
    expect(scripts).toHaveLength(1);
    expect(stylesheets).toHaveLength(2);

    await act(async () => stylesheets[1]!.dispatchEvent(new Event("load")));
    expect(create).toHaveBeenCalledOnce();
    expect(create).toHaveBeenCalledWith(
      expect.any(HTMLElement),
      expect.objectContaining({ disabledExtensions: ["volseg"] })
    );
    expect(loadPdb).toHaveBeenCalledWith("1ZNI");
    expect(screen.queryByRole("button", { name: "重试" })).toBeNull();
  });
});
