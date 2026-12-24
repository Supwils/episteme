const FIELD_ORDER = ["形而上学", "认识论", "伦理学", "美学", "政治哲学", "逻辑学"];
const OTHER = "其他主题";

/**
 * Articles name their field freely ("认识论 / 社会哲学", "归纳与确证"), so grouping by
 * the raw value gives dozens of one-card groups. The first field named decides
 * the group; a group of one joins 其他主题 and keeps its own field as `note`.
 */
export function groupByField<T extends { field: string }>(
  items: readonly T[]
): { item: T; category: string; note?: string }[] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const primary = (item.field.split(/[/·]/)[0] ?? "").trim() || OTHER;
    groups.set(primary, [...(groups.get(primary) ?? []), item]);
  }

  const known = FIELD_ORDER.filter((field) => groups.has(field));
  const rest = [...groups.keys()]
    .filter((field) => !FIELD_ORDER.includes(field) && field !== OTHER)
    .filter((field) => groups.get(field)!.length > 1)
    .sort((a, b) => groups.get(b)!.length - groups.get(a)!.length);
  const named = [...known, ...rest];
  const others = [...groups].filter(([field]) => !named.includes(field)).flatMap(([, own]) => own);

  return [
    ...named.flatMap((category) => groups.get(category)!.map((item) => ({ item, category }))),
    ...others.map((item) => ({ item, category: OTHER })),
  ].map((row) =>
    row.item.field && row.item.field !== row.category ? { ...row, note: row.item.field } : row
  );
}
