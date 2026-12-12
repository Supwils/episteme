import { ATLAS_ERAS } from "@/content/human-history/data/atlas-content";
import { HistoryReadingPage } from "../../components/HistoryReadingPage";

export const metadata = { title: "历史图谱文字版 — 人类历史" };

export default function AtlasReadingPage() {
  return (
    <HistoryReadingPage title="历史图谱文字版" href="/human-history/atlas">
      {ATLAS_ERAS.map((era) => (
        <section key={era.id}>
          <h2 className="font-display text-xl">
            {era.name} · {era.sub}
          </h2>
          {era.topics.map((topic) => (
            <details key={topic.id} className="border-border-faint border-b">
              <summary className="cursor-pointer font-semibold">{topic.name}</summary>
              {topic.scenes.map((scene) => (
                <div key={scene.title}>
                  <h3 className="font-semibold">{scene.title}</h3>
                  <p>{scene.body}</p>
                </div>
              ))}
            </details>
          ))}
        </section>
      ))}
    </HistoryReadingPage>
  );
}
