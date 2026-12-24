import { describe, expect, it } from "vitest";
import { getAllDialogues } from "@/lib/dialogues";
import { thinkerDisplayName } from "@/lib/mdx";
import { parseDialogueTurns } from "../dialogue-turns";

describe("parseDialogueTurns", () => {
  it("gives each paragraph to the speaker marked in the text", () => {
    const content = [
      "# 题目",
      "## 背景",
      "没有人说话的一节。",
      "## 盘问",
      "法庭上。",
      "**甲**：第一句。",
      "甲接着说的一段。",
      "**乙**（起身）：回答。",
      "**证人**：旁人的话。",
      "**甲：**再问。",
      "**乙**：再答。",
    ].join("\n\n");
    expect(
      parseDialogueTurns(content, ["甲", "乙"]).map(({ speaker, text }) => [speaker, text])
    ).toEqual([
      [null, "法庭上。"],
      ["甲", "第一句。\n\n甲接着说的一段。"],
      ["乙", "回答。"],
      [null, "证人：旁人的话。"],
      ["甲", "再问。"],
      ["乙", "再答。"],
    ]);
  });

  it("offers no interactive version for an analysis without speaker marks", () => {
    expect(parseDialogueTurns("## 论证\n\n一段分析。\n\n又一段分析。", ["甲", "乙"])).toEqual([]);
  });

  it("recognises the real marked dialogues and only names their participants", () => {
    const parsed = getAllDialogues().map((dialogue) => {
      const names = dialogue.participants.map(thinkerDisplayName);
      return { slug: dialogue.slug, names, turns: parseDialogueTurns(dialogue.content, names) };
    });
    const bySlug = new Map(parsed.map((entry) => [entry.slug, entry]));
    expect(
      bySlug.get("apology")!.turns.find((turn) => turn.text.startsWith("法律。"))?.speaker
    ).toBe("美勒托斯");
    expect(bySlug.get("statesman")!.turns[0]).toMatchObject({
      speaker: null,
      text: expect.stringMatching(/^苏格拉底：/),
    });
    // The analyses among the dialogues; everything else is marked speech.
    expect(parsed.filter((entry) => entry.turns.length === 0).map((entry) => entry.slug)).toEqual(
      expect.arrayContaining(["gettier-dialogue", "theaetetus", "three-dialogues"])
    );
    expect(parsed.filter((entry) => entry.turns.length === 0).length).toBeLessThanOrEqual(4);
    for (const { names, turns } of parsed) {
      for (const { speaker } of turns) if (speaker) expect(names).toContain(speaker);
    }
  });
});
