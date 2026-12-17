// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DOMAIN_IDENTITIES } from "@/lib/domain-identity";
import { DOMAIN_CLUSTERS } from "@/lib/domain-clusters";
import { getDomainStats } from "@/lib/site-stats";
import { getPhraseCorpus } from "@/lib/search/corpus-store";
import { VOLUMES, onDesk } from "@/components/library/volumes";
import { Library } from "@/components/library/Library";
import { spreadCount } from "@/components/library/Pages";
import { GET } from "../book/route";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const request = (query: string) => GET(new Request("https://example.org/new/book?" + query));

describe("subject books", () => {
  it("gives each registered subject a distinct cover and reachable prose", async () => {
    expect(VOLUMES.map((book) => book.id).sort()).toEqual(
      DOMAIN_IDENTITIES.map((d) => d.id).sort()
    );
    expect(new Set(VOLUMES.map((book) => book.plate)).size).toBe(VOLUMES.length);
    for (const { id } of VOLUMES) {
      const contents = await (await request("domain=" + id)).json();
      expect(contents.length, id).toBe(getDomainStats(id).articles);
      expect(contents[0].url).toMatch(new RegExp("^/" + id + "/"));
      expect(contents[0].title).toBeTruthy();
    }
  });

  it("wraps each filtered shelf without duplicates or skipping a volume", () => {
    for (const cluster of DOMAIN_CLUSTERS) {
      const shelf = VOLUMES.filter((book) => book.cluster === cluster.id);
      const visible = onDesk(shelf, 0);
      expect(new Set(visible.map(({ volume }) => volume.id)).size).toBe(visible.length);
      expect(visible.find(({ slot }) => slot === -1)?.volume).toBe(shelf.at(-1));
      expect(onDesk(shelf, shelf.length - 1).find(({ slot }) => slot === 1)?.volume).toBe(shelf[0]);
    }
  });

  it("bounds text to the selected entry and rejects foreign paths", async () => {
    const { corpus, docs } = await getPhraseCorpus();
    const index = docs.findIndex((doc) => doc.u.startsWith("/cosmology/"));
    const article = encodeURIComponent(docs[index]!.u);
    const response = await request("domain=cosmology&article=" + article);
    expect((await response.json()).join("\u2029")).toBe(
      corpus.text.slice(corpus.offsets[index], corpus.offsets[index + 1]! - 1)
    );
    expect((await request("domain=law&article=" + article)).status).toBe(404);
    expect((await request("domain=../content")).status).toBe(404);
  });
});

describe("reading desk", () => {
  it("counts fractional widths and includes a final half-filled spread", () => {
    expect(spreadCount(3818, 882.4, 96)).toBe(4);
    expect(spreadCount(4307, 882.4, 96)).toBe(5);
    expect(spreadCount(278, 278, 40)).toBe(1);
    expect(spreadCount(914, 278, 40)).toBe(3);
  });

  it("opens a real book, turns the index, reads an article, then restores both locations", async () => {
    vi.stubGlobal("fetch", (url: string) => request(url.split("?")[1]!));
    render(<Library />);
    const opener = screen.getByRole("button", { name: "翻开宇宙学" });
    opener.focus();
    fireEvent.click(opener);
    const reader = within(screen.getByRole("dialog"));
    const next = await reader.findByRole("button", { name: "下一页" });
    fireEvent.click(next);
    const entry = reader.getAllByRole("button", { name: /^阅读 / })[0]!;
    const name = entry.getAttribute("aria-label")!;
    entry.focus();
    fireEvent.click(entry);
    const url = reader.getByRole("link", { name: /原文/ }).getAttribute("href")!;
    expect(url).toMatch(/^\/cosmology\//);
    await reader.findByRole("article");
    expect(screen.getByRole("dialog").contains(document.activeElement)).toBe(true);
    const back = reader.getByRole("button", { name: "返回目录" });
    back.focus();
    fireEvent.click(back);
    expect(document.activeElement).toBe(reader.getByRole("button", { name }));
    fireEvent.click(reader.getByRole("button", { name: "合上书" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(opener);
  });

  it("keeps arrows in the book, restores title matches and clears an empty result", async () => {
    vi.stubGlobal("fetch", (url: string) => request(url.split("?")[1]!));
    render(<Library />);
    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("button", { name: "翻开此书" }));
    const book = await screen.findByRole("dialog", { name: /生命科学/ });
    const reader = within(book);
    await reader.findByRole("button", { name: "下一页" });
    const first = reader.getAllByRole("button", { name: /^阅读 / })[0]!;
    const title = first.getAttribute("aria-label")!.slice(3);
    fireEvent.keyDown(book, { key: "ArrowRight" });
    expect(reader.queryByRole("button", { name: "阅读 " + title })).toBeNull();
    const field = reader.getByRole("searchbox");
    fireEvent.change(field, { target: { value: "zz-invalid-title" } });
    expect(reader.getByText("没有匹配的文章")).toBeTruthy();
    fireEvent.change(field, { target: { value: title } });
    fireEvent.click(reader.getByRole("button", { name: "阅读 " + title }));
    await reader.findByRole("article");
    fireEvent.click(reader.getByRole("button", { name: "返回目录" }));
    expect((reader.getByRole("searchbox") as HTMLInputElement).value).toBe(title);
  });

  it("turns measured text both ways, respects the last page and disconnects on close", async () => {
    let measure: () => void;
    const disconnect = vi.fn();
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          measure = callback;
        }
        observe() {}
        disconnect = disconnect;
      }
    );
    vi.stubGlobal("fetch", (url: string) => request(url.split("?")[1]!));
    render(<Library />);
    fireEvent.click(screen.getByRole("button", { name: "翻开此书" }));
    const reader = within(screen.getByRole("dialog"));
    fireEvent.click((await reader.findAllByRole("button", { name: /^阅读 / }))[0]!);
    const text = await reader.findByRole("article");
    text.style.width = "278px";
    text.style.columnGap = "40px";
    Object.defineProperties(text, { clientWidth: { value: 278 }, scrollWidth: { value: 914 } });
    act(() => measure());
    const next = reader.getByRole("button", { name: "下一页" });
    fireEvent.click(next);
    expect(text.style.transform).toContain("-1 *");
    fireEvent.click(next);
    expect(text.style.transform).toContain("-2 *");
    expect(next.hasAttribute("disabled")).toBe(true);
    fireEvent.click(reader.getByRole("button", { name: "上一页" }));
    expect(text.style.transform).toContain("-1 *");
    fireEvent.click(reader.getByRole("button", { name: "合上书" }));
    expect(disconnect).toHaveBeenCalled();
  });

  it("retries the same volume after failure, and aborts a pending read on close", async () => {
    const fetchBook = vi
      .fn()
      .mockResolvedValueOnce(new Response("", { status: 503 }))
      .mockImplementation(() => new Promise(() => {}));
    vi.stubGlobal("fetch", fetchBook);
    render(<Library />);
    fireEvent.click(screen.getByRole("button", { name: "生命与心灵" }));
    fireEvent.click(screen.getByRole("button", { name: "翻开生命科学" }));
    fireEvent.click(await screen.findByRole("button", { name: "重试" }));
    expect(fetchBook.mock.calls[1]![0]).toEqual(fetchBook.mock.calls[0]![0]);
    fireEvent.click(screen.getByRole("button", { name: "合上书" }));
    expect(fetchBook.mock.calls[1]![1].signal.aborted).toBe(true);
  });
});
