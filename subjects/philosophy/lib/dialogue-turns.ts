import { toSearchableText } from "@/lib/search/extract";

export type DialogueTurn = {
  /** A participant's display name, or null for narration between the speeches. */
  speaker: string | null;
  text: string;
  section: string;
};

// `**苏格拉底**：…`, `**苏格拉底：**…` or `**苏格拉底**（起身）：…` at the start of a paragraph.
const SPEAKER_MARK = /^\*\*([^*\n]{1,24}?)(?:[：:]\*\*|\*\*(?:（[^）]*）)?[：:])\s*/;
const MIN_TURNS = 4;

/**
 * The text may shorten a name: 陌生人 for 爱利亚陌生人, 尼采 for a full name. One
 * extra character is a different person: 苏格拉底 is not 小苏格拉底.
 */
function matchParticipant(mark: string, participants: readonly string[]): string | undefined {
  return (
    participants.find((name) => name === mark) ??
    participants.find((name) => name.endsWith(mark) && name.length - mark.length > 1)
  );
}

/**
 * Splits a dialogue into speeches by the speaker marks in its text. A paragraph
 * without a mark continues the speech before it. Speech by anyone who is not a
 * listed participant stays narration, mark included, so a line is never given
 * to the wrong person. Returns [] when the text is an analysis, not a marked
 * dialogue; such articles have no interactive version.
 */
export function parseDialogueTurns(
  content: string,
  participants: readonly string[]
): DialogueTurn[] {
  const turns: DialogueTurn[] = [];
  for (const block of content.split(/\n(?=## )/)) {
    if (!block.startsWith("## ")) continue;
    const lineEnd = block.indexOf("\n");
    const section = block.slice(3, lineEnd < 0 ? undefined : lineEnd).trim();
    const inSection: DialogueTurn[] = [];
    for (const raw of block.slice(section.length + 3).split(/\n\s*\n/)) {
      const paragraph = raw.trim();
      if (!paragraph || /^(-{3,}|#)/.test(paragraph)) continue;
      const mark = SPEAKER_MARK.exec(paragraph);
      const speaker = mark && matchParticipant(mark[1]!, participants);
      const text = toSearchableText(speaker ? paragraph.slice(mark[0].length) : paragraph).trim();
      if (!text) continue;
      const previous = inSection.at(-1);
      if (!mark && previous) previous.text += `\n\n${text}`;
      else inSection.push({ speaker: speaker ?? null, text, section });
    }
    // Background, reading notes and references carry no speech.
    if (inSection.some((turn) => turn.speaker)) turns.push(...inSection);
  }
  const speeches = turns.filter((turn) => turn.speaker);
  const speakers = new Set(speeches.map((turn) => turn.speaker));
  return speeches.length >= MIN_TURNS && speakers.size > 1 ? turns : [];
}
