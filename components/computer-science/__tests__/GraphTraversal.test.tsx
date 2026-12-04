// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { GraphTraversal } from "../GraphTraversal";

afterEach(cleanup);

describe("GraphTraversal BFS order", () => {
  it("lists a node in visit order only after it is dequeued", () => {
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      onchange: null,
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;

    render(<GraphTraversal />);
    const order = screen
      .getAllByText(/访问顺序/)
      .find((el) => el.tagName === "DIV")
      ?.textContent?.replace(/\s+/g, " ")
      .trim();
    expect(order).toBe("访问顺序 A");
  });

  it("starts from a node chosen with the keyboard controls", () => {
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      onchange: null,
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;

    render(<GraphTraversal />);
    fireEvent.click(screen.getByRole("button", { name: "C" }));
    const order = screen
      .getAllByText(/访问顺序/)
      .find((el) => el.tagName === "DIV")
      ?.textContent?.replace(/\s+/g, " ")
      .trim();
    expect(order).toBe("访问顺序 C");
    expect(screen.getByRole("button", { name: "C" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("explains orange as queued in BFS and an already visited ancestor in DFS", () => {
    render(<GraphTraversal />);
    const graph = screen.getByRole("img", { name: /当前访问节点 A/ });
    const nodeA = graph.querySelector('circle[cx="15"][cy="18"]');
    const nodeB = graph.querySelector('circle[cx="50"][cy="12"]');
    expect(nodeB?.getAttribute("fill")).toBe("#e0a458");
    expect(screen.getByText(/橙色为队列中待访问的节点/)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "深度优先 DFS", pressed: false }));
    fireEvent.click(screen.getByRole("button", { name: "单步" }));
    expect(screen.getByRole("img", { name: /当前访问节点 B/ })).toBe(graph);
    expect(nodeA?.getAttribute("fill")).toBe("#e0a458");
    expect(screen.getByText("A → B")).toBeTruthy();
    expect(screen.getByText(/橙色为仍在递归栈中的祖先节点/)).toBeTruthy();
    expect(screen.queryByText(/橙色为队列中待访问的节点/)).toBeNull();
  });

  it("contrasts shortest and discovery paths and steps backward over actual backtracking", () => {
    render(<GraphTraversal />);
    expect(screen.getByText("尚未发现 I")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "最后一步" }));
    expect(screen.getByText("A → E → I（2 条边）")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "深度优先 DFS" }));
    fireEvent.click(screen.getByRole("button", { name: "最后一步" }));
    expect(screen.getByText("A → B → C → E → D → G → H → I（7 条边）")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "上一步" }));
    expect(screen.getByText("回溯：B 出栈，回到 A")).toBeTruthy();
    expect(screen.getByRole("img", { name: /回溯：B 出栈，回到 A/ })).toBeTruthy();

    fireEvent.change(screen.getByRole("combobox", { name: "目标节点" }), {
      target: { value: "3" },
    });
    expect(screen.getByText("A → B → C → E → D（4 条边）")).toBeTruthy();
    expect(screen.getByText("回溯：B 出栈，回到 A")).toBeTruthy();
  });
});
