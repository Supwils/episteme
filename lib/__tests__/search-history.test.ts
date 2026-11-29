// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  addToSearchHistory,
  clearSearchHistory,
  getSearchHistory,
  removeFromSearchHistory,
} from "../search-history";

const key = "uk-search-history";

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
});

describe("saved search history", () => {
  it("preserves existing queries when a partial edit cannot read storage", () => {
    const saved = ["哈密顿算符", "辛亥革命"];
    localStorage.setItem(key, JSON.stringify(saved));
    const read = vi.spyOn(localStorage, "getItem").mockImplementation(() => {
      throw new Error("Storage read unavailable");
    });
    addToSearchHistory("贝叶斯方法");
    removeFromSearchHistory("辛亥革命");
    read.mockRestore();

    expect(getSearchHistory()).toEqual(saved);
    removeFromSearchHistory("辛亥革命");
    expect(getSearchHistory()).toEqual(["哈密顿算符"]);
  });

  it("clears history when explicitly asked even if storage reads fail", () => {
    localStorage.setItem(key, '["熵"]');
    const read = vi.spyOn(localStorage, "getItem").mockImplementation(() => {
      throw new Error("Storage read unavailable");
    });
    clearSearchHistory();
    read.mockRestore();
    expect(localStorage.getItem(key)).toBeNull();
  });

  it("restores at most ten distinct usable entries from older data", () => {
    const recent = ["熵", "概率", "地球", "进化", "图谱", "牛顿", "唐代", "唐诗", "伦理", "美学"];
    localStorage.setItem(key, JSON.stringify(["  熵 ", null, "", ...recent, "过早的记录"]));
    expect(getSearchHistory()).toEqual(recent);
  });
});
