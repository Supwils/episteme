// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ERAS } from "@/subjects/history/lib/eras";
import { getEventRouteRecord } from "@/subjects/history/lib/event-route-data";
import { getFigureRouteRecord } from "@/subjects/history/lib/figure-route-data";
import { HISTORY_FIGURE_CATALOG } from "@/subjects/history/lib/history-catalog";
import EraPage from "../eras/[slug]/page";
import EventPage from "../events/[slug]/page";
import FigurePage from "../figures/[slug]/page";
import FiguresPage from "../figures/page";
import KnowledgeArticlePage from "../knowledge/[slug]/page";

vi.mock("next/navigation", () => ({
  usePathname: () => "/human-history",
  useSearchParams: () => new URLSearchParams(),
  notFound: () => {
    throw new Error("not found");
  },
}));

afterEach(cleanup);

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

it("keeps an event's reading, facts, people, related events and sources", async () => {
  const event = (await getEventRouteRecord("农业革命"))!;
  const { container } = render(await EventPage(params(encodeURIComponent(event.title))));
  expect(screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent)).toEqual([
    "农业革命",
  ]);
  const text = container.textContent!;
  for (const page of event.detail!.pages) {
    expect(screen.getByRole("heading", { level: 2, name: page.title }).id).toMatch(/^page-\d+$/);
    for (const paragraph of page.body.split("\n\n")) expect(text).toContain(paragraph);
  }
  for (const fact of event.detail!.facts) expect(text).toContain(fact);
  for (const { title } of event.resolvedReferences) expect(text).toContain(title);

  const related = screen.getByRole("heading", { name: "相关事件" }).closest("section")!;
  const titles = event.relatedEvents.map((r) => (r.source === event.title ? r.target : r.source));
  expect(
    within(related)
      .getAllByRole("link")
      .map((link) => link.textContent)
  ).toEqual([...new Set(titles)]);
});

it("keeps a figure's life, dates, record and debates", async () => {
  const figure = (await getFigureRouteRecord("奥古斯都"))!;
  const { container } = render(await FigurePage(params(encodeURIComponent(figure.name))));
  const text = container.textContent!;
  for (const part of [
    figure.title,
    figure.quote,
    figure.quoteSource!,
    ...figure.longDesc.split("\n\n"),
    ...figure.keyEvents.map((event) => event.title),
    ...figure.achievements,
    ...figure.controversies,
    ...figure.impact,
  ]) {
    expect(text).toContain(part);
  }
  // 63 BCE to 14 CE, without a year 0.
  expect(text).toContain("约 76 岁");
});

it("links an era to its events, its people and the other eras", async () => {
  const era = ERAS.find(({ id }) => id === "classical")!;
  render(await EraPage(params(era.id)));
  const people = screen.getByRole("heading", { name: "关键人物" }).closest("section")!;
  expect(within(people).getAllByRole("link")).toHaveLength(
    HISTORY_FIGURE_CATALOG.filter((figure) => figure.era === era.id).length
  );
  const others = screen.getByRole("heading", { name: "其他时代" }).closest("section")!;
  expect(within(others).getAllByRole("link")).toHaveLength(ERAS.length - 1);
});

it("shows a knowledge article's registered image as an image", async () => {
  render(await KnowledgeArticlePage(params("科学史--炼金术到化学")));
  expect(screen.getByRole("img", { name: /1789 年版第 192 页局部/ })).toBeTruthy();
});

it("lists every figure once, grouped by era", () => {
  const { container } = render(<FiguresPage />);
  expect(container.querySelectorAll(".section-browser__card")).toHaveLength(
    HISTORY_FIGURE_CATALOG.length
  );
  expect(
    Array.from(container.querySelectorAll(".section-browser__heading h2"), (h) => h.textContent)
  ).toEqual(ERAS.map((era) => era.name));
});
