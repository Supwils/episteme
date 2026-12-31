/** Parameters that belong to the 22-subject map; any other one asks for the full graph. */
const MAP_PARAMS = new Set(["source", "subject"]);

export function requestsFullGraph(params: URLSearchParams): boolean {
  return [...params.keys()].some((key) => !MAP_PARAMS.has(key));
}

/**
 * An address that stays on the full graph. A bare /knowledge-graph is the subject
 * map, so clearing the last filter names the default layout instead.
 */
export function graphHref(pathname: string, params: URLSearchParams): string {
  const next = new URLSearchParams(params);
  if (!requestsFullGraph(next)) next.set("layout", "force");
  return `${pathname}?${next.toString()}`;
}
