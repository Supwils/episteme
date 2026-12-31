"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ATLAS_ERAS } from "@/content/human-history/data/atlas-content";

const TOPICS = ATLAS_ERAS.flatMap((era) => era.topics.map((topic) => ({ era, topic })));

function topicFromUrl(): number {
  const id = new URLSearchParams(window.location.search).get("topic");
  return Math.max(
    0,
    TOPICS.findIndex(({ topic }) => topic.id === id)
  );
}

/** Every era with its topics in one table, and the chosen topic's scenes below it. */
export function HistoryAtlas() {
  const [index, setIndex] = useState(0);
  const reader = useRef<HTMLElement>(null);
  const { era, topic } = TOPICS[index]!;

  useEffect(() => {
    const restore = () => setIndex(topicFromUrl());
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function open(next: number) {
    setIndex(next);
    const url = new URL(window.location.href);
    url.searchParams.set("topic", TOPICS[next]!.topic.id);
    window.history.replaceState(null, "", url);
    reader.current?.focus({ preventScroll: true });
    reader.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="hist-atlas">
      <label className="hist-atlas__select">
        选择主题
        <select value={index} onChange={(event) => open(Number(event.target.value))}>
          {ATLAS_ERAS.map((group) => (
            <optgroup key={group.id} label={group.name}>
              {group.topics.map((item) => (
                <option key={item.id} value={TOPICS.findIndex((entry) => entry.topic === item)}>
                  {item.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <ol className="hist-atlas__table" aria-label="时代与主题">
        {ATLAS_ERAS.map((group) => (
          <li key={group.id} data-current={group === era || undefined}>
            <h2>{group.name}</h2>
            <p>{group.sub}</p>
            <ul>
              {group.topics.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={item === topic}
                    onClick={() => open(TOPICS.findIndex((entry) => entry.topic === item))}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <article
        ref={reader}
        tabIndex={-1}
        aria-labelledby="atlas-topic"
        className="hist-atlas__reader"
      >
        <header>
          <p>{era.name}</p>
          <h2 id="atlas-topic">{topic.name}</h2>
          <p>{topic.scenes.length} 个场景</p>
          <Link href={`/human-history/timeline#${era.id}`} prefetch={false}>
            {era.name}的全部事件 →
          </Link>
        </header>
        <ol>
          {topic.scenes.map((scene) => (
            <li key={scene.title}>
              <h3>{scene.title}</h3>
              <p>{scene.body}</p>
            </li>
          ))}
        </ol>
        <TopicPager index={index} onOpen={open} />
      </article>
    </div>
  );
}

function TopicPager({ index, onOpen }: { index: number; onOpen: (index: number) => void }) {
  return (
    <nav aria-label="相邻主题">
      {[
        { label: "上一个主题", target: index - 1 },
        { label: "下一个主题", target: index + 1 },
      ].map(
        ({ label, target }) =>
          TOPICS[target] && (
            <button key={label} type="button" onClick={() => onOpen(target)}>
              <span>{label}</span>
              {TOPICS[target].topic.name}
            </button>
          )
      )}
    </nav>
  );
}
