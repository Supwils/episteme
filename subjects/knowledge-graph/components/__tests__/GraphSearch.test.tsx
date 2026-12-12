// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { GraphSearch, type GroupedSearchResult } from "../GraphSearch";
import { DomainFilters } from "../DomainFilters";
import { ALL_DOMAINS } from "../../lib/constants";
import { GraphA11yAnnouncer } from "../GraphA11yAnnouncer";

const results: GroupedSearchResult[] = [
  {
    domain: "physics",
    items: [
      {
        node: { id: "light", label: "光", type: "concept", domain: "physics" },
        score: 2,
        matchField: "label-exact",
      },
      {
        node: { id: "optics", label: "光学", type: "concept", domain: "physics" },
        score: 1,
        matchField: "label-substring",
      },
    ],
  },
];

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("announces and scrolls to the option reached with the arrow keys", () => {
  const scroll = vi.spyOn(HTMLElement.prototype, "scrollIntoView");
  const select = vi.fn();
  render(
    <GraphSearch
      searchQuery="光"
      searchResults={results}
      onSearchChange={vi.fn()}
      onSearchSelect={select}
    />
  );
  const search = screen.getByRole("combobox", { name: "搜索知识图谱节点" });
  expect(search.hasAttribute("aria-controls")).toBe(false);

  fireEvent.focus(search);
  expect(search.getAttribute("aria-controls")).toBe(screen.getByRole("listbox").id);
  expect(search.hasAttribute("aria-activedescendant")).toBe(false);
  fireEvent.keyDown(search, { key: "ArrowDown" });
  fireEvent.keyDown(search, { key: "ArrowDown" });

  const active = screen.getByRole("option", { selected: true });
  expect(active.textContent).toContain("光学");
  expect(search.getAttribute("aria-activedescendant")).toBe(active.id);
  expect(scroll.mock.contexts.at(-1)).toBe(active);

  expect(fireEvent.keyDown(search, { key: "Enter", isComposing: true })).toBe(true);
  expect(select).not.toHaveBeenCalled();
  expect(fireEvent.keyDown(search, { key: "Enter" })).toBe(false);
  expect(select).toHaveBeenCalledWith("optics");
});

it("dismisses the suggestions when keyboard focus leaves the search controls", () => {
  render(
    <>
      <GraphSearch
        searchQuery="光"
        searchResults={results}
        onSearchChange={vi.fn()}
        onSearchSelect={vi.fn()}
      />
      <button type="button">其他筛选</button>
    </>
  );
  const search = screen.getByRole("combobox");
  act(() => search.focus());
  fireEvent.keyDown(search, { key: "ArrowDown" });
  expect(search.getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByRole("option", { selected: true }).getAttribute("tabindex")).toBe("-1");

  const next = screen.getByRole("button", { name: "其他筛选" });
  act(() => next.focus());

  expect(document.activeElement).toBe(next);
  expect(search.getAttribute("aria-expanded")).toBe("false");
  expect(search.hasAttribute("aria-activedescendant")).toBe(false);
  act(() => search.focus());
  expect(search.getAttribute("aria-expanded")).toBe("true");
  expect(search.hasAttribute("aria-activedescendant")).toBe(false);
});

it("shows the graph's published domain label in a result group", () => {
  render(
    <GraphSearch
      searchQuery="规则"
      searchResults={[
        {
          domain: "law",
          items: [
            {
              node: { id: "law-rules", label: "规则", type: "concept", domain: "law" },
              score: 1,
              matchField: "label-exact",
            },
          ],
        },
      ]}
      onSearchChange={vi.fn()}
      onSearchSelect={vi.fn()}
    />
  );
  fireEvent.focus(screen.getByRole("combobox"));
  const law = screen.getByRole("group", { name: "法学" });
  expect(within(law).getByRole("option", { name: /规则/ })).toBeTruthy();
  expect(screen.queryByText("law")).toBeNull();
});

it("labels an event result by its own domain instead of calling every event historical", () => {
  const event = (id: string, label: string, domain: "life-science" | "history") => ({
    domain,
    items: [
      {
        node: { id, label, type: "event" as const, domain },
        score: 1,
        matchField: "tag" as const,
      },
    ],
  });
  render(
    <GraphSearch
      searchQuery="危机"
      searchResults={[
        event("lifescience:great-oxidation", "大氧化与生态压力", "life-science"),
        event("history:great-depression", "大萧条", "history"),
      ]}
      onSearchChange={vi.fn()}
      onSearchSelect={vi.fn()}
    />
  );
  fireEvent.focus(screen.getByRole("combobox"));
  const oxidation = screen.getByRole("option", { name: /大氧化与生态压力/ });
  expect(oxidation.textContent).toContain("事件");
  expect(oxidation.textContent).not.toContain("历史");
  expect(screen.getByRole("option", { name: /大萧条/ }).textContent).toContain("历史事件");
});

it("keeps the highlighted node across reordered results and clears it when filtered out", () => {
  const select = vi.fn();
  const props = { searchQuery: "光", onSearchChange: vi.fn(), onSearchSelect: select };
  const { rerender } = render(<GraphSearch {...props} searchResults={results} />);
  const search = screen.getByRole("combobox");
  act(() => search.focus());
  fireEvent.keyDown(search, { key: "ArrowDown" });
  fireEvent.keyDown(search, { key: "ArrowDown" });
  const optics = screen.getByRole("option", { selected: true });
  const group = results[0]!;

  rerender(
    <GraphSearch {...props} searchResults={[{ ...group, items: [...group.items].reverse() }]} />
  );
  expect(screen.getByRole("option", { selected: true }).id).toBe(optics.id);

  rerender(<GraphSearch {...props} searchResults={[]} />);
  expect(search.getAttribute("aria-expanded")).toBe("false");
  expect(search.hasAttribute("aria-activedescendant")).toBe(false);
  expect(screen.queryByRole("option")).toBeNull();
  expect(screen.getByRole("status").textContent).toContain("当前筛选下没有匹配的节点");
  fireEvent.keyDown(search, { key: "Enter" });
  expect(select).not.toHaveBeenCalled();
});

it("uses Escape to dismiss search without closing a detail panel behind it", () => {
  const onParentKey = vi.fn();
  const change = vi.fn();
  render(
    <div onKeyDown={onParentKey}>
      <GraphSearch
        searchQuery="光"
        searchResults={results}
        onSearchChange={change}
        onSearchSelect={vi.fn()}
      />
    </div>
  );
  const search = screen.getByRole("combobox");
  act(() => search.focus());
  fireEvent.keyDown(search, { key: "Escape" });
  expect(change).toHaveBeenCalledWith("");
  expect(onParentKey).not.toHaveBeenCalled();
  expect(search.getAttribute("aria-expanded")).toBe("false");
});

it("announces the selected node's domain in Chinese", async () => {
  render(
    <GraphA11yAnnouncer
      nodeCount={1}
      edgeCount={0}
      selectedLabel="规则"
      selectedType="概念"
      selectedDomain="law"
    />
  );
  const status = screen.getByRole("status");
  await waitFor(() => expect(status.textContent).toContain("法学"));
});

it("lets readers toggle the latest domains in the graph filter", () => {
  const toggle = vi.fn();
  const view = render(
    <DomainFilters activeDomains={new Set(ALL_DOMAINS)} onDomainToggle={toggle} />
  );
  expect(screen.getAllByRole("button")).toHaveLength(ALL_DOMAINS.length);
  const law = screen.getByRole<HTMLButtonElement>("button", {
    name: "隐藏法学领域",
    pressed: true,
  });
  fireEvent.click(law);
  expect(toggle).toHaveBeenCalledWith("law");

  view.rerender(<DomainFilters activeDomains={new Set(["physics"])} onDomainToggle={toggle} />);
  expect(screen.getByRole("button", { name: "显示法学领域", pressed: false })).toBe(law);
  const lastActive = screen.getByRole<HTMLButtonElement>("button", { pressed: true });
  expect(lastActive.disabled).toBe(true);
  fireEvent.click(lastActive);
  expect(toggle).toHaveBeenCalledTimes(1);
  expect(law.disabled).toBe(false);
});

it("announces the full graph again when the last filter is cleared", async () => {
  const view = (count: number | null) => (
    <GraphA11yAnnouncer nodeCount={5} edgeCount={3} filteredNodeCount={count} />
  );
  const { rerender } = render(view(2));
  const status = screen.getByRole("status");
  await waitFor(() => expect(status.textContent).toContain("2 个"));
  rerender(view(null));
  await waitFor(() => expect(status.textContent).toContain("5 个"));
});

it("announces an empty graph after filtering all nodes away", () => {
  render(<GraphA11yAnnouncer nodeCount={0} edgeCount={0} />);
  expect(screen.getByRole("status").textContent).toContain("没有节点");
});
