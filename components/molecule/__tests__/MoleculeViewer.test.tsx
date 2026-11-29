// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createKnowledgeSection } from "@/lib/knowledge-domain";
import { MoleculeViewer } from "../MoleculeViewer";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  delete (globalThis as { molstar?: unknown }).molstar;
});

describe("MoleculeViewer", () => {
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
    const scripts: HTMLScriptElement[] = [];
    const append = document.head.appendChild.bind(document.head);
    vi.spyOn(document.head, "appendChild").mockImplementation((node) => {
      // Insert the elements for real, but drive load events without a server.
      if (node instanceof HTMLScriptElement) {
        expect(node.getAttribute("src")).toBe("/vendor/molstar/molstar.js");
        node.removeAttribute("src");
        scripts.push(node);
      }
      if (node instanceof HTMLLinkElement) node.removeAttribute("href");
      return append(node);
    });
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
});
