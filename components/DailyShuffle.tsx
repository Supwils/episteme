"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { coincidenceFollowHref, curiosityFollowLabel } from "@/lib/curiosities";
import type { DailySelected } from "@/lib/daily-selector";
import { acceptsDailyEditionPayload, dailyEdition } from "@/lib/daily-display";
import { formatDisplayDate, getWeekday } from "@/lib/daily-date";
import { DailyDomainGrid } from "./DailyDomainGrid";
import { DailyKnowledgeCard } from "./DailyKnowledgeCard";
import { DailyQuestionCard } from "./DailyQuestionCard";
import { OnThisDay } from "./OnThisDay";
import { useDailySnapshot } from "./useDailySnapshot";
import "./daily-card.css";

export function DailyShuffle({ initial }: { initial: DailySelected }) {
  const {
    snapshot: daily,
    loading,
    isDefault,
    ready,
    load,
  } = useDailySnapshot(initial, "/api/daily", acceptsDailyEditionPayload);
  const offset = useRef(0);
  const [failedEdition, setFailedEdition] = useState<DailySelected | null>(null);
  const { lead, entries, history } = dailyEdition(daily);
  const shuffleButton = useRef<HTMLButtonElement>(null);
  const resetButton = useCallback((node: HTMLButtonElement | null) => {
    if (!node) return;
    return () => {
      if (document.activeElement === node) shuffleButton.current?.focus();
    };
  }, []);

  async function changeEdition(reset: boolean) {
    if (loading || !ready) return;
    setFailedEdition(null);
    const next = isDefault ? 1 : offset.current + 1;
    const result = await load(reset ? "/api/daily" : `/api/daily/shuffle?offset=${next}`);
    if (!result) {
      setFailedEdition(daily);
      return;
    }
    offset.current = reset ? 0 : next;
  }

  return (
    <div className="daily-edition">
      <header className="edition-masthead">
        <h1>每日知识</h1>
        <time dateTime={daily.date} aria-live="polite" aria-atomic="true">
          <span className="sr-only">{formatDisplayDate(daily.date)}</span>
          <span className="home-daily__date" aria-hidden="true">
            {daily.date}
          </span>
          <span>{getWeekday(daily.date)}</span>
        </time>
      </header>
      <div className="edition-toolbar">
        <span role="status" aria-atomic="true">
          <span>{isDefault ? "今日精选" : "随机一组"}</span>
          <span className="sr-only">{loading ? "，正在更新" : `，头条：${lead.title}`}</span>
        </span>
        <div>
          {!isDefault && (
            <button
              ref={resetButton}
              type="button"
              aria-disabled={loading}
              onClick={() => void changeEdition(true)}
            >
              回到今日精选
            </button>
          )}
          <button
            type="button"
            ref={shuffleButton}
            aria-disabled={loading || !ready}
            onClick={() => void changeEdition(false)}
            aria-label="换一批知识"
          >
            {loading ? "正在更新…" : "换一批"}
            <span aria-hidden="true">↻</span>
          </button>
        </div>
      </div>
      {failedEdition === daily && (
        <p role="status" className="edition-feedback">
          这次更新未成功，可以再试一次。
        </p>
      )}
      <DailyKnowledgeCard pick={lead} />
      <div className="edition-notes">
        <DailyQuestionCard question={daily.question} />
        <aside className="edition-fact" aria-label="趣味知识">
          <h2 className="edition-kicker">趣味知识</h2>
          <p>{daily.fact}</p>
        </aside>
      </div>
      <nav aria-label="每日栏目" className="edition-contents">
        <a href="#daily-picks">学科选读 ↓</a>
        {history.length > 0 && <a href="#daily-history">历史上的今天 ↓</a>}
        <a href="#daily-coincidence">跨学科巧合 ↓</a>
      </nav>
      <DailyDomainGrid picks={entries} />
      {history.length > 0 && (
        <div id="daily-history">
          <OnThisDay events={history} date={daily.date} />
        </div>
      )}
      <article id="daily-coincidence" className="edition-coincidence">
        <span className="edition-kicker">今日跨学科巧合</span>
        <h2>{daily.curiosity.title}</h2>
        <p>{daily.curiosity.detail}</p>
        <Link href={coincidenceFollowHref(daily.curiosity.url)} className="edition-text-link">
          {curiosityFollowLabel(daily.curiosity.url)}
        </Link>
      </article>
    </div>
  );
}
