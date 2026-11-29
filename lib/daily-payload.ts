export function isDailyRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isDailyArticle(value: unknown): value is Record<string, unknown> {
  return (
    isDailyRecord(value) &&
    typeof value.title === "string" &&
    typeof value.description === "string" &&
    typeof value.url === "string" &&
    (value.year === undefined || Number.isInteger(value.year))
  );
}

export function acceptsHomeTodayPayload(value: unknown): boolean {
  if (!isDailyRecord(value) || !isDailyRecord(value.coincidence)) return false;
  const { lead, shelf, coincidence } = value;
  return (
    typeof value.fact === "string" &&
    (lead == null ||
      (isDailyArticle(lead) &&
        typeof lead.label === "string" &&
        typeof lead.domain === "string" &&
        typeof lead.cluster === "string")) &&
    Array.isArray(shelf) &&
    shelf.every(
      (pick) =>
        isDailyRecord(pick) &&
        typeof pick.url === "string" &&
        typeof pick.label === "string" &&
        typeof pick.domainTitle === "string" &&
        Number.isInteger(pick.level) &&
        (pick.seal === null || typeof pick.seal === "string") &&
        (pick.pigment === null || typeof pick.pigment === "string")
    ) &&
    typeof coincidence.href === "string" &&
    typeof coincidence.title === "string" &&
    typeof coincidence.teaser === "string"
  );
}
