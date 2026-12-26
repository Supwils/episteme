/** First-paragraph text and undirected edge keys, shared by the hand-built domain graphs. */

export function extractDescription(content: string): string {
  const lines = content.split("\n");
  let desc = "";
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      if (desc) break;
      continue;
    }
    if (trimmed.startsWith("#")) continue;
    if (trimmed.startsWith("---")) continue;
    if (trimmed.startsWith("|")) continue;
    if (trimmed.startsWith(">")) continue;
    desc += (desc ? " " : "") + trimmed;
    if (desc.length > 200) break;
  }
  desc = desc.replace(/\*\*(.*?)\*\*/g, "$1");
  desc = desc.replace(/\*(.*?)\*/g, "$1");
  desc = desc.replace(/\[(.*?)\]\(.*?\)/g, "$1");
  if (desc.length > 150) {
    desc = desc.slice(0, 147) + "...";
  }
  return desc;
}

export function normalizeEdgeKey(a: string, b: string): string {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}
