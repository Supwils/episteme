// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { KnowledgeProfileSearch } from "../KnowledgeProfileSearch";
import { KnowledgeTargetSearch } from "../KnowledgeTargetSearch";
import type { KnowledgeTargetSearchResult } from "@/lib/knowledge-branch";

const result = (id: string, label: string): KnowledgeTargetSearchResult => ({
  id,
  label,
  domainLabel: "哲学",
  domainColor: "#a88adf",
  level: 1,
  levelSource: "curated",
  anchorLabel: label,
  distance: 1,
  confidence: "direct",
  candidateCount: 1,
});

const socrates = result("philosophy:socrates", "苏格拉底");
const plato = result("philosophy:plato", "柏拉图");

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function mockTargets(results: KnowledgeTargetSearchResult[]) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ results }),
    })
  );
}

function renderSearch(
  kind: "profile" | "target",
  onSelect: (id: string) => void | Promise<void> = () => {}
) {
  render(
    kind === "profile" ? (
      <KnowledgeProfileSearch masteredIds={new Set()} onConfirm={onSelect} />
    ) : (
      <KnowledgeTargetSearch
        selectedTarget={null}
        filter={null}
        onClearFilter={() => {}}
        onSelect={async (id) => onSelect(id)}
      />
    )
  );
  return screen.getByRole("combobox");
}

describe("knowledge search comboboxes", () => {
  it.each(["profile", "target"] as const)(
    "scrolls the keyboard-highlighted %s option into view",
    async (kind) => {
      const scroll = vi.spyOn(HTMLElement.prototype, "scrollIntoView");
      mockTargets(
        Array.from({ length: 8 }, (_, index) => result(`node:${index}`, `第 ${index + 1} 条`))
      );
      const input = renderSearch(kind);
      act(() => input.focus());
      const last = await screen.findByRole("option", { name: /第 8 条/ });
      fireEvent.mouseEnter(last);
      expect(scroll).not.toHaveBeenCalled();
      for (let index = 0; index < 7; index += 1) fireEvent.keyDown(input, { key: "ArrowUp" });
      for (let index = 0; index < 7; index += 1) fireEvent.keyDown(input, { key: "ArrowDown" });

      expect(input.getAttribute("aria-activedescendant")).toBe(last.id);
      expect(scroll.mock.contexts.at(-1)).toBe(last);
      expect(scroll).toHaveBeenLastCalledWith({ block: "nearest", inline: "nearest" });
    }
  );
  it.each(["profile", "target"] as const)(
    "links the %s combobox to its mounted list",
    async (kind) => {
      mockTargets([socrates]);
      const input = renderSearch(kind);
      expect(input.hasAttribute("aria-controls")).toBe(false);
      fireEvent.focus(input);
      const list = await screen.findByRole("listbox");
      expect(input.getAttribute("aria-controls")).toBe(list.id);
      fireEvent.keyDown(input, { key: "Escape" });
      expect(input.hasAttribute("aria-controls")).toBe(false);
    }
  );

  it.each(["profile", "target"] as const)(
    "reopens the focused %s input after Escape",
    async (kind) => {
      mockTargets([socrates]);
      const input = renderSearch(kind);
      fireEvent.focus(input);
      await screen.findByRole("option");
      fireEvent.keyDown(input, { key: "Escape" });
      fireEvent.keyDown(input, { key: "ArrowDown" });
      expect(input.getAttribute("aria-expanded")).toBe("true");
      expect((await screen.findByRole("option")).getAttribute("aria-selected")).toBe("false");
      fireEvent.keyDown(input, { key: "Escape" });
      fireEvent.click(input);
      expect(input.getAttribute("aria-expanded")).toBe("true");
    }
  );

  it.each(["profile", "target"] as const)(
    "leaves IME candidate keys to the %s input",
    async (kind) => {
      mockTargets([socrates, plato]);
      const choose = vi.fn();
      const input = renderSearch(kind, choose);
      fireEvent.focus(input);
      const option = await screen.findByRole("option", { name: /苏格拉底/ });
      fireEvent.mouseEnter(option);
      for (const key of ["ArrowDown", "Escape", "Enter"]) {
        const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
        Object.defineProperty(event, "isComposing", { value: true });
        fireEvent(input, event);
        expect(event.defaultPrevented).toBe(false);
        expect(option.getAttribute("aria-selected")).toBe("true");
        expect(input.getAttribute("aria-expanded")).toBe("true");
      }
      expect(choose).not.toHaveBeenCalled();
      fireEvent.keyDown(input, { key: "Enter" });
      expect(choose).toHaveBeenCalledWith(socrates.id);
    }
  );

  it("marks the highlighted profile option as selected, not the mastered one", async () => {
    mockTargets([socrates, plato]);
    render(
      <KnowledgeProfileSearch masteredIds={new Set(["philosophy:socrates"])} onConfirm={() => {}} />
    );
    fireEvent.focus(screen.getByRole("combobox", { name: "搜索已掌握知识节点" }));
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(2));
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
    const options = screen.getAllByRole("option");
    expect(options[0]!.getAttribute("aria-selected")).toBe("true");
    expect(options[1]!.getAttribute("aria-selected")).toBe("false");
    expect((options[0] as HTMLButtonElement).disabled).toBe(true);
  });

  it("marks the highlighted target option as selected", async () => {
    mockTargets([socrates, plato]);
    render(
      <KnowledgeTargetSearch
        selectedTarget={null}
        filter={null}
        onClearFilter={() => {}}
        onSelect={async () => {}}
      />
    );
    fireEvent.focus(screen.getByRole("combobox"));
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(2));
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
    const options = screen.getAllByRole("option");
    expect(options[0]!.getAttribute("aria-selected")).toBe("false");
    expect(options[1]!.getAttribute("aria-selected")).toBe("true");
  });

  it.each(["profile", "target"] as const)(
    "retains the latest %s results after an old body resolves",
    async (kind) => {
      let finishOld!: (value: { results: KnowledgeTargetSearchResult[] }) => void;
      const oldBody = vi.fn(
        () =>
          new Promise<{ results: KnowledgeTargetSearchResult[] }>(
            (resolve) => (finishOld = resolve)
          )
      );
      vi.stubGlobal(
        "fetch",
        vi.fn(async (url: string) => ({
          ok: true,
          json:
            new URL(url, "https://example.test").searchParams.get("q") === "苏格拉底"
              ? oldBody
              : async () => ({ results: [plato] }),
        }))
      );
      const input = renderSearch(kind);
      fireEvent.focus(input);
      fireEvent.change(input, { target: { value: "苏格拉底" } });
      await waitFor(() => expect(oldBody).toHaveBeenCalledOnce());
      fireEvent.change(input, { target: { value: "柏拉图" } });
      await screen.findByRole("option", { name: /柏拉图/ });

      await act(async () => finishOld({ results: [socrates] }));
      expect(screen.queryByRole("option", { name: /柏拉图/ })).toBeTruthy();
    }
  );

  it.each(["profile", "target"] as const)(
    "does not select a hidden %s result after Escape",
    async (kind) => {
      mockTargets([socrates, plato]);
      const choose = vi.fn();
      const input = renderSearch(kind, choose);
      fireEvent.focus(input);
      await screen.findByRole("option", { name: /苏格拉底/ });
      fireEvent.keyDown(input, { key: "ArrowDown" });
      fireEvent.keyDown(input, { key: "Escape" });
      fireEvent.keyDown(input, { key: "ArrowDown" });
      fireEvent.keyDown(input, { key: "Enter" });

      expect(choose).not.toHaveBeenCalled();
      expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    }
  );

  it("keeps a fresh target search open when an earlier selection finishes", async () => {
    mockTargets([socrates, plato]);
    let finishChoice!: () => void;
    const input = renderSearch(
      "target",
      () => new Promise<void>((resolve) => (finishChoice = resolve))
    );
    fireEvent.focus(input);
    fireEvent.click(await screen.findByRole("option", { name: /苏格拉底/ }));
    fireEvent.change(input, { target: { value: "柏拉图" } });
    await act(async () => finishChoice());

    expect((input as HTMLInputElement).value).toBe("柏拉图");
    await screen.findByRole("option", { name: /柏拉图/ });
  });

  it.each(["profile", "target"] as const)(
    "prevents keyboard selection of previous %s results during an edited query",
    async (kind) => {
      let finish!: (value: { results: KnowledgeTargetSearchResult[] }) => void;
      const current = vi.fn(
        () =>
          new Promise<{ results: KnowledgeTargetSearchResult[] }>((resolve) => (finish = resolve))
      );
      vi.stubGlobal(
        "fetch",
        vi.fn(async (url: string) => ({
          ok: true,
          json:
            new URL(url, "https://episteme.test").searchParams.get("q") === "柏拉图"
              ? current
              : async () => ({ results: [socrates] }),
        }))
      );
      const choose = vi.fn();
      const input = renderSearch(kind, choose);
      fireEvent.focus(input);
      await screen.findByRole("option", { name: /苏格拉底/ });

      fireEvent.change(input, { target: { value: "柏拉图" } });
      await waitFor(() => expect(current).toHaveBeenCalledOnce());
      expect(screen.queryByRole("option", { name: /苏格拉底/ })).toBeNull();
      fireEvent.keyDown(input, { key: "ArrowDown" });
      await act(async () => fireEvent.keyDown(input, { key: "Enter" }));
      expect(choose).not.toHaveBeenCalled();

      await act(async () => finish({ results: [plato] }));
      await screen.findByRole("option", { name: /柏拉图/ });
    }
  );

  it.each(["profile", "target"] as const)(
    "rejects an invalid %s result and recovers on the next query",
    async (kind) => {
      const fetchTarget = vi
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ results: [{ ...socrates, confidence: "unknown" }] }),
        })
        .mockResolvedValueOnce({ ok: true, json: async () => ({ results: [plato] }) });
      vi.stubGlobal("fetch", fetchTarget);
      const input = renderSearch(kind);
      fireEvent.focus(input);

      expect(await screen.findByRole("status")).toBeTruthy();
      expect(screen.queryByRole("option")).toBeNull();
      fireEvent.change(input, { target: { value: "柏拉图" } });
      await screen.findByRole("option", { name: /柏拉图/ });
    }
  );
});
