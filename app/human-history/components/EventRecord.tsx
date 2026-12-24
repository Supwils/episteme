import type { EnrichedEvent } from "@/subjects/history/lib/event-route-data";
import {
  RecordList,
  RecordParagraphs,
  RecordQuote,
  RecordReferences,
  RecordSection,
} from "./HistoryRecord";

/** An event's text. Shared by the event page and scripts/gen-article-review.ts. */
export function EventRecord({ event }: { event: EnrichedEvent }) {
  const pages = event.detail?.pages ?? [];
  const facts = event.detail?.facts ?? [];
  const quote = event.detail?.quote;
  return (
    <div className="md-prose">
      {quote && <RecordQuote text={quote.text} author={quote.author} />}
      {pages.map((page, index) => (
        <RecordSection key={index} id={`page-${index + 1}`} title={page.title}>
          <RecordParagraphs text={page.body} />
        </RecordSection>
      ))}
      {pages.length === 0 && event.longDesc && <RecordParagraphs text={event.longDesc} />}
      {facts.length > 0 && (
        <RecordSection id="facts" title="知识卡片">
          <RecordList items={facts} />
        </RecordSection>
      )}
      {event.resolvedReferences.length > 0 && (
        <RecordSection id="references" title="参考文献">
          <RecordReferences references={event.resolvedReferences} />
        </RecordSection>
      )}
    </div>
  );
}
