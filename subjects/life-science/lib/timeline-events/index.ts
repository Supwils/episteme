import type { TimelineEvent } from "./types";
import { ERA_0_3_EVENTS } from "./era-0-3";
import { ERA_4_7_EVENTS } from "./era-4-7";
import { timelineAgeMa } from "./chronology";
import { timelineFigureLabel } from "./figure-label";
import type { TimelinePreview } from "./types";

export type { TimelineEvent } from "./types";
export { timelineFigureLabel } from "./figure-label";

export const TIMELINE_EVENTS: TimelineEvent[] = [...ERA_0_3_EVENTS, ...ERA_4_7_EVENTS];

export function getTimelineEventById(id: string): TimelineEvent | undefined {
  return TIMELINE_EVENTS.find((e) => e.id === id);
}

export function getAllTimelineEvents(): TimelineEvent[] {
  return TIMELINE_EVENTS;
}

export function getTimelineChronology() {
  return TIMELINE_EVENTS.map((event) => ({ event, ageMa: timelineAgeMa(event.era) })).sort(
    (a, b) => (b.ageMa ?? -1) - (a.ageMa ?? -1)
  );
}

export function getTimelinePreviews(): TimelinePreview[] {
  return getTimelineChronology().map(({ event, ageMa }) => ({
    id: event.id,
    era: event.era,
    event: event.event,
    detail: event.detail,
    category: event.category,
    keyFigures: event.keyFigures.map((figure) => timelineFigureLabel(event, figure)),
    ageMa,
  }));
}
