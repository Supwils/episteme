// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { DailySelected, DailySelectedEvent, DailySelectedFact } from "@/lib/daily-selector";
import { DailyShuffle } from "../DailyShuffle";
import DailyPage from "@/app/daily/page";
import { getDailySelected } from "@/lib/daily-selector";
import { getHomeToday } from "@/lib/home-today";
import { TodaySectionView } from "../portal/TodaySectionView";

const ARTICLE = "/law/judgment-analyses/carlill-v-carbolic-smoke-ball";

function event(title: string): DailySelectedEvent {
  return { title, description: "说明", url: ARTICLE };
}

function fact(title: string): DailySelectedFact {
  return { title, description: "说明", url: ARTICLE };
}

function selection(curiosityTitle: string): DailySelected {
  return {
    date: "2026-10-07",
    seed: 1,
    physics: event("物理"),
    history: event("历史"),
    philosophy: event("哲学"),
    economics: event("经济"),
    psychology: event("心理"),
    mathematics: fact("数学"),
    lifeScience: fact("生命"),
    cosmology: fact("宇宙"),
    computerScience: fact("计算"),
    politicalScience: fact("政治"),
    earthScience: fact("地球"),
    medicine: fact("医学"),
    chemistry: fact("化学"),
    sociology: fact("社会"),
    linguistics: fact("语言"),
    law: fact("法学"),
    arts: fact("艺术"),
    literature: fact("文学"),
    religion: fact("宗教"),
    engineering: fact("工程"),
    education: fact("教育"),
    anthropology: fact("人类"),
    curiosity: { title: curiosityTitle, detail: "细节。", url: ARTICLE },
    question: "今天问什么？",
    fact: "一条事实",
    onThisDay: [],
  };
}

function mockMatchMedia() {
  window.matchMedia = ((query: string) => ({
    matches: query === "(prefers-reduced-motion: reduce)",
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    onchange: null,
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-10-07T00:00:00+08:00"));
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("DailyShuffle roll label", () => {
  it("advances the page date and historical events together when a roll crosses midnight", async () => {
    mockMatchMedia();
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-31T15:59:50Z"));
    const next = getDailySelected(new Date("2026-12-31T16:00:01Z"), 1);
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve(
          new Response(JSON.stringify(next), {
            headers: { "X-Daily-Refresh-After": "86399000" },
          })
        )
      )
    );
    render(DailyPage());
    expect(screen.getByText(/2026年12月31日/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "换一批知识" }));
    expect(await screen.findByText(/2027年1月1日/)).toBeTruthy();
    expect(screen.getByText("2027-01-01")).toBeTruthy();
    expect(screen.queryByText(/2026年12月31日/)).toBeNull();
  });

  it("keeps today's label when the roll does not return a selection", async () => {
    mockMatchMedia();
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: false, json: () => Promise.resolve(null) }))
    );
    render(<DailyShuffle initial={selection("原来的巧合")} />);
    fireEvent.click(screen.getByRole("button", { name: "换一批知识" }));
    expect(await screen.findByText("换一批")).toBeTruthy();
    expect(screen.getByText("今日精选")).toBeTruthy();
    expect(screen.getByText(/这次更新未成功/)).toBeTruthy();
    expect(screen.getByText("原来的巧合")).toBeTruthy();
  });

  it("keeps the previous edition when a successful response drops one subject", async () => {
    mockMatchMedia();
    const previous = getDailySelected(new Date());
    const next = getDailySelected(new Date(), 1);
    const response = (payload: unknown) =>
      Response.json(payload, { headers: { "X-Daily-Refresh-After": "86400000" } });
    vi.stubGlobal(
      "fetch",
      vi
        .fn<typeof fetch>()
        .mockResolvedValueOnce(response({ ...next, physics: null }))
        .mockResolvedValueOnce(response(next))
    );
    render(<DailyShuffle initial={previous} />);
    const shuffle = screen.getByRole("button", { name: "换一批知识" });
    fireEvent.click(shuffle);
    expect(await screen.findByText(/这次更新未成功/)).toBeTruthy();
    expect(screen.getByText(previous.curiosity.title)).toBeTruthy();

    fireEvent.click(shuffle);
    expect(await screen.findByText("随机一组")).toBeTruthy();
    expect(screen.getByText(next.curiosity.title)).toBeTruthy();
  });

  it("keeps the home edition if a shelf item is invalid, then refreshes the whole section", async () => {
    mockMatchMedia();
    const previous = getHomeToday(new Date("2026-10-06T12:00:00Z"));
    const next = getHomeToday(new Date());
    const response = (payload: unknown) =>
      Response.json(payload, { headers: { "X-Daily-Refresh-After": "86400000" } });
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(response({ ...next, shelf: [null] }))
      .mockResolvedValueOnce(response(next));
    vi.stubGlobal("fetch", fetcher);
    await act(async () => render(<TodaySectionView initial={previous}>{null}</TodaySectionView>));
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(screen.getByText(previous.date)).toBeTruthy();
    expect(screen.queryByText(next.date)).toBeNull();

    await act(async () => window.dispatchEvent(new Event("online")));
    expect(screen.getByText(next.date)).toBeTruthy();
    expect(screen.queryByText(previous.date)).toBeNull();
  });

  it("labels a successful roll as a fresh set", async () => {
    mockMatchMedia();
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          headers: new Headers({ "X-Daily-Refresh-After": "86400000" }),
          json: () => Promise.resolve(selection("换来的巧合")),
        })
      )
    );
    render(<DailyShuffle initial={selection("原来的巧合")} />);
    fireEvent.click(screen.getByRole("button", { name: "换一批知识" }));
    expect(await screen.findByText("换来的巧合")).toBeTruthy();
    expect(screen.getByText("随机一组")).toBeTruthy();
    expect(screen.queryByText("原来的巧合")).toBeNull();
  });

  it("shows a selection once and groups it by the article's destination", () => {
    const snapshot = selection("巧合");
    snapshot.economics.url = "/economics/concepts/supply";
    snapshot.psychology.url = "/psychology/experiments/conditioning";
    render(<DailyShuffle initial={snapshot} />);
    const index = screen.getByRole("region", { name: "按学科选读" });
    expect(screen.getAllByRole("heading", { name: "经济" })).toHaveLength(1);
    expect(screen.getAllByRole("heading", { name: "心理" })).toHaveLength(1);
    const filters = within(index).getByRole("group", { name: "筛选每日选读" });
    fireEvent.click(within(filters).getByRole("button", { name: "生命与心灵" }));
    const link = within(index).getByRole("link", { name: /心理学/ });
    expect(link.getAttribute("href")).toBe(snapshot.psychology.url);
    expect(within(index).queryByRole("heading", { name: "经济" })).toBeNull();
    fireEvent.click(within(filters).getByRole("button", { name: "全部" }));
    expect(within(index).getByRole("link", { name: /经济学/ })).toBeTruthy();
  });
});
