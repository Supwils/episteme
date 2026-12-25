// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { GlobalSearch } from "../GlobalSearch";
import { preloadSearch, SearchLauncher } from "../SearchLauncher";
import { SearchTrigger } from "../SearchTrigger";
import { loadSearchDialog } from "../search/load-search-dialog";

const route = vi.hoisted(() => ({ pathname: "/", search: "", chunkReady: true }));
let pending: Array<(dialog: typeof GlobalSearch) => void>;
vi.mock("next/navigation", () => ({
  usePathname: () => route.pathname,
  useSearchParams: () => new URLSearchParams(route.search),
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock("@/lib/search/client", () => ({
  createSearchClient: () => ({ dispose: vi.fn() }),
}));
vi.mock("../search/load-search-dialog", () => ({
  loadSearchDialog: vi.fn(),
}));

beforeEach(() => {
  Object.assign(route, { pathname: "/", search: "", chunkReady: true });
  pending = [];
  vi.mocked(loadSearchDialog)
    .mockReset()
    .mockImplementation(() =>
      route.chunkReady
        ? Promise.resolve(GlobalSearch)
        : new Promise((resolve) => pending.push(resolve))
    );
});
afterEach(cleanup);

const requestSearch = () => act(() => document.dispatchEvent(new Event("open-global-search")));
const finishLoading = () =>
  act(async () => {
    route.chunkReady = true;
    for (const resolve of pending.splice(0)) resolve(GlobalSearch);
  });

it("leaves the lazy search unopened on repeat while blocking the browser shortcut", async () => {
  render(<SearchLauncher />);
  expect(fireEvent.keyDown(document, { key: "k", ctrlKey: true, repeat: true })).toBe(false);
  expect(screen.queryByRole("dialog")).toBeNull();

  expect(fireEvent.keyDown(document, { key: "k", ctrlKey: true })).toBe(false);
  expect(await screen.findByRole("dialog")).toBeDefined();
});

it("opens for a button pressed before anything was listening, and only once", async () => {
  const button = render(<SearchTrigger />);
  fireEvent.click(screen.getByRole("button", { name: /打开搜索/ }));
  const launcher = render(<SearchLauncher />);
  expect(await screen.findByRole("dialog")).toBeDefined();

  launcher.unmount();
  render(<SearchLauncher />);
  await finishLoading();
  expect(screen.queryByRole("dialog")).toBeNull();
  button.unmount();
});

it.each([{ pathname: "/read" }, { search: "q=history" }])(
  "expires a lazy request when the route changes by %j and accepts a new request",
  async (change) => {
    route.chunkReady = false;
    const view = render(<SearchLauncher />);
    requestSearch();
    Object.assign(route, change);
    view.rerender(<SearchLauncher />);
    await finishLoading();
    expect(screen.queryByRole("dialog")).toBeNull();
    requestSearch();
    expect(await screen.findByRole("dialog")).toBeDefined();
  }
);

it("keeps a new request made on the destination before the chunk arrives", async () => {
  route.chunkReady = false;
  const view = render(<SearchLauncher />);
  requestSearch();
  route.pathname = "/read";
  view.rerender(<SearchLauncher />);
  requestSearch();
  await finishLoading();
  expect(screen.getByRole("dialog")).toBeDefined();
});

it("keeps a pending request across rerenders of the same URL", async () => {
  route.chunkReady = false;
  const view = render(<SearchLauncher />);
  requestSearch();
  view.rerender(<SearchLauncher />);
  await finishLoading();
  expect(screen.getByRole("dialog")).toBeDefined();
});

it("cancels a pending shortcut when the reader presses Escape", async () => {
  route.chunkReady = false;
  render(<SearchLauncher />);
  requestSearch();
  fireEvent.keyDown(document, { key: "Escape" });

  await finishLoading();

  expect(screen.queryByRole("dialog")).toBeNull();
});

it("does not revive an expired request on returning to its original URL", async () => {
  route.chunkReady = false;
  const view = render(<SearchLauncher />);
  requestSearch();
  route.pathname = "/read";
  view.rerender(<SearchLauncher />);
  route.pathname = "/";
  await finishLoading();
  view.rerender(<SearchLauncher />);
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("consumes a failed speculative preload without replacing the page or opening recovery", async () => {
  vi.mocked(loadSearchDialog).mockRejectedValueOnce(new Error("missing chunk"));
  render(<SearchLauncher />);

  await act(async () => preloadSearch());

  expect(screen.queryByRole("status")).toBeNull();
  requestSearch();
  expect(await screen.findByRole("dialog")).toBeTruthy();
});

it("keeps the current page readable and offers the full search page or reload after a chunk fails", async () => {
  vi.mocked(loadSearchDialog).mockRejectedValueOnce(new Error("missing chunk"));
  render(
    <>
      <main>继续阅读正文</main>
      <button type="button">搜索按钮</button>
      <SearchLauncher />
    </>
  );
  const origin = screen.getByRole("button", { name: "搜索按钮" });
  origin.focus();
  requestSearch();

  const fallback = await screen.findByRole("link", { name: "打开搜索页" });
  expect(screen.getByRole("main").textContent).toBe("继续阅读正文");
  expect(fallback.getAttribute("href")).toBe("/search");
  expect(document.activeElement).toBe(fallback);
  expect(screen.getByRole("button", { name: "重新加载本页" })).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "关闭" }));
  expect(screen.queryByRole("link", { name: "打开搜索页" })).toBeNull();
  expect(document.activeElement).toBe(origin);
});

it("offers full search while a chunk stalls and lets the reader cancel the wait", async () => {
  vi.useFakeTimers();
  try {
    route.chunkReady = false;
    render(<SearchLauncher />);
    requestSearch();
    act(() => vi.advanceTimersByTime(2000));
    expect(screen.queryByRole("link", { name: "打开搜索页" })?.getAttribute("href")).toBe(
      "/search"
    );
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    await finishLoading();
    expect(screen.queryByRole("dialog")).toBeNull();
  } finally {
    vi.useRealTimers();
  }
});
