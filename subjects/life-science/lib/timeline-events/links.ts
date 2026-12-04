export const TIMELINE_URL = "/life-science/timeline";
export const TIMELINE_EVENT_PARAM = "event";

export function timelineSelectionHref(id: string): string {
  return `${TIMELINE_URL}?${TIMELINE_EVENT_PARAM}=${encodeURIComponent(id)}#timeline-chart`;
}
