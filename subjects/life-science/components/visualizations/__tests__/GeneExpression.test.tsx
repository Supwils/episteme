// @vitest-environment happy-dom
import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GeneExpression } from "../GeneExpression";

vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  AnimatePresence: ({ children }: { children: ReactNode }) => children,
}));

afterEach(cleanup);

const TEMPLATE_TO_MRNA: Record<string, string> = { A: "U", T: "A", G: "C", C: "G" };

const codingInput = () => screen.getByLabelText(/输入 DNA 编码链/) as HTMLInputElement;
const enterCodingStrand = (value: string) => fireEvent.change(codingInput(), { target: { value } });
const showMode = (name: "总览" | "转录" | "翻译") =>
  fireEvent.click(screen.getByRole("button", { name }));

function drawnPairs() {
  const diagram = screen.getByRole("img", { name: "转录过程示意图" });
  return [...diagram.querySelectorAll("[data-pair]")].map((pair) => ({
    template: pair.querySelector('text[data-strand="template"]')!.textContent!,
    mrna: pair.querySelector('text[data-strand="mrna"]')!.textContent!,
    bonds: pair.querySelectorAll("line").length,
  }));
}

function overviewRow(strand: "coding" | "template" | "mrna") {
  const row = document.querySelector<HTMLElement>(`div[data-strand="${strand}"]`)!;
  return [...row.querySelectorAll<HTMLElement>("span.inline-flex")];
}

const peptide = () =>
  within(screen.getByRole("table"))
    .getAllByRole("row")
    .slice(1)
    .map((row) => within(row).getAllByRole("cell")[1]!.textContent);

describe("GeneExpression transcription", () => {
  it("draws a complementary template/mRNA pair for every base of the default input", () => {
    render(<GeneExpression />);
    const coding = codingInput().value;
    showMode("转录");

    const pairs = drawnPairs();
    expect(pairs).toHaveLength(coding.length);
    for (const pair of pairs) {
      expect(pair.mrna).toBe(TEMPLATE_TO_MRNA[pair.template]);
      expect(pair.bonds).toBe(1);
    }
    expect(pairs.map((pair) => pair.mrna).join("")).toBe(coding.replace(/T/g, "U"));
  });

  it("keeps the three overview strands consistent with the coding-strand convention", () => {
    render(<GeneExpression />);
    const coding = codingInput().value;
    const read = (strand: "coding" | "template" | "mrna") =>
      overviewRow(strand)
        .map((cell) => cell.textContent)
        .join("");

    expect(read("coding")).toBe(coding);
    expect(read("mrna")).toBe(coding.replace(/T/g, "U"));
    [...read("template")].forEach((base, i) => {
      expect(read("mrna")[i]).toBe(TEMPLATE_TO_MRNA[base]);
    });
    expect(screen.getByText("编码链 5'→3'")).toBeTruthy();
    expect(screen.getByText("模板链 3'→5'")).toBeTruthy();
  });

  it("wraps a maximum-length input instead of cutting the diagram short", () => {
    render(<GeneExpression />);
    enterCodingStrand("ATGC".repeat(15));
    showMode("转录");

    expect(drawnPairs()).toHaveLength(60);
    expect(screen.getAllByText(/第 31–60 位/)).toHaveLength(2);
  });
});

describe("GeneExpression translation", () => {
  it("translates the default input from its first AUG to the stop codon", () => {
    render(<GeneExpression />);
    showMode("翻译");

    expect(peptide()).toEqual(["Met", "Ala", "Lys", "Glu", "Leu", "Trp", "Stop"]);
    expect(screen.getByText(/第 7–\s*9 位/)).toBeTruthy();
  });

  it.each([
    ["TATGCGTAGCTAA", ["Met", "Arg", "Ser", "Stop"]],
    ["CCATGAAATGA", ["Met", "Lys", "Stop"]],
  ])("finds a start codon outside reading frame 0 in %s", (coding, expected) => {
    render(<GeneExpression />);
    enterCodingStrand(coding);
    showMode("翻译");

    expect(screen.queryByText(/未找到起始密码子/)).toBeNull();
    expect(peptide()).toEqual(expected);
  });

  it("marks only the translated codons on the mRNA row, starting at the AUG offset", () => {
    render(<GeneExpression />);
    enterCodingStrand("TATGCGTAGCTAAGG");

    const roles = overviewRow("mrna").map((cell) => cell.dataset.codonRole);
    expect(roles).toEqual([
      "untranslated",
      ...Array<string>(3).fill("start"),
      ...Array<string>(6).fill("codon"),
      ...Array<string>(3).fill("stop"),
      "untranslated",
      "untranslated",
    ]);
  });

  it("still reports a sequence with no AUG anywhere", () => {
    render(<GeneExpression />);
    enterCodingStrand("TTTCCCGGG");

    expect(screen.getByText("未找到起始密码子 AUG")).toBeTruthy();
  });
});
