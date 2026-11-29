import { describe, expect, it } from "vitest";
import { dailyCardHref, dailyEdition, dailyLabelFor, dedupeDailyEvents } from "@/lib/daily-display";
import { getDailyKnowledge } from "@/lib/daily-knowledge";
import { getDailySelected } from "@/lib/daily-selector";
import { getHomeToday } from "@/lib/home-today";

// 23 September: Neptune's discovery (1846) is filed in both the history and the
// physics pools, and neither pool's label matched the article it linked to.
const NEPTUNE_DAY = new Date(2026, 8, 23);

describe("daily display", () => {
  it("shows an event filed in two pools once", () => {
    const { items } = getDailyKnowledge(NEPTUNE_DAY);
    const neptune = dedupeDailyEvents(items).filter((item) => item.title === "海王星被发现");
    expect(items.filter((item) => item.title === "海王星被发现").length).toBeGreaterThan(1);
    expect(neptune).toHaveLength(1);
  });

  it("keeps the same lead on the home and daily pages even without an anniversary", () => {
    const date = new Date("2026-01-07T12:00:00+08:00");
    const selected = getDailySelected(date);
    const home = getHomeToday(date);
    expect(selected.onThisDay).toHaveLength(0);
    expect(home.lead).toEqual(dailyEdition(selected).lead);
    expect(home.fact).toBe(selected.fact);
  });

  it("keeps an anniversary in its timeline even when a subject selects it too", () => {
    const selected = getDailySelected(new Date("2026-06-06T12:00:00+08:00"));
    const edition = dailyEdition(selected);
    const anniversary = edition.history.find((event) => event.title.includes("诺曼底"));
    expect(anniversary?.year).toBe(1944);
    expect([edition.lead, ...edition.entries].map((item) => item.title)).not.toContain(
      anniversary?.title
    );
  });

  it("keeps the timeline copy of an anniversary with two titles and the same article", () => {
    const selected = getDailySelected(new Date("2026-04-22T12:00:00+08:00"));
    expect(selected.philosophy.title).toBe("康德出生");
    const { lead, entries, history } = dailyEdition(selected);
    expect(lead.title).toBe("牛顿出生");
    expect(history.map((event) => event.title)).toEqual(["第一个地球日", "康德诞生"]);
    expect(entries.some((entry) => entry.url === selected.philosophy.url)).toBe(false);
  });

  it("keeps the original headline when the timeline links to its article in the same year", () => {
    const selected = getDailySelected(new Date("2026-09-02T12:00:00+08:00"));
    expect(selected.onThisDay.map((event) => event.title)).toContain("日本投降");
    const { lead, history } = dailyEdition(selected);
    expect(lead.title).toBe("日本正式投降");
    expect(lead.year).toBe(1945);
    expect(history.some((event) => event.url === lead.url)).toBe(false);
  });

  it("keeps events with a shared directory or a different year", () => {
    const selected = getDailySelected(new Date("2026-04-22T12:00:00+08:00"));
    const kant = selected.onThisDay.find((event) => event.title === "康德诞生")!;
    const directory = "/philosophy/thinkers";
    const { lead, entries } = dailyEdition({
      ...selected,
      physics: { ...kant, title: "康德次年", year: kant.year + 1 },
      history: { ...kant, title: "哲学人物目录", url: directory },
      onThisDay: [...selected.onThisDay, { ...kant, title: "旧哲学人物目录", url: directory }],
    });
    expect([lead, ...entries].map((item) => item.title)).toEqual(
      expect.arrayContaining(["康德次年", "哲学人物目录"])
    );
  });

  it("labels an event by the domain it links to, not the pool it came from", () => {
    expect(dailyLabelFor("/universe-physics/knowledge-base/经典物理--万有引力", "人类历史")).toBe(
      "宇宙物理"
    );
    expect(dailyLabelFor("/cosmology/knowledge-base/太阳系--gas-giants", "宇宙物理")).toBe(
      "宇宙学"
    );
    expect(dailyLabelFor("/human-history/timeline", "历史")).toBe("人类历史");
    expect(dailyLabelFor(undefined, "知识")).toBe("知识");
  });

  it("does not follow a script or protocol-relative card url", () => {
    expect(dailyCardHref("/philosophy/thinkers/socrates", "/daily")).toBe(
      "/philosophy/thinkers/socrates"
    );
    expect(dailyCardHref("javascript:alert(1)", "/daily")).toBe("/daily");
    expect(dailyCardHref("//evil.example/phish", "/universe-physics")).toBe("/universe-physics");
    expect(dailyCardHref(undefined, "/daily")).toBe("/daily");
  });

  it("never lets two pools pick the same event on the same day", () => {
    for (let offset = 0; offset < 5; offset++) {
      const daily = getDailySelected(NEPTUNE_DAY, offset);
      const picks = [
        daily.physics,
        daily.history,
        daily.philosophy,
        daily.economics,
        daily.psychology,
      ];
      expect(dedupeDailyEvents(picks)).toHaveLength(picks.length);
    }
  });

  it("drops events the page has already shown above", () => {
    const events = [
      { title: "海王星被发现", year: 1846 },
      { title: "另一件事", year: 1900 },
    ];
    expect(dedupeDailyEvents(events, [{ title: "海王星被发现", year: 1846 }])).toEqual([
      { title: "另一件事", year: 1900 },
    ]);
  });
});
