import { CIVILIZATIONS, DIMENSIONS } from "@/subjects/history/lib/civilization-comparison";
import { HistoryReadingPage } from "../../components/HistoryReadingPage";

export const metadata = { title: "文明对比文字版 — 人类历史" };

export default function CivilizationsReadingPage() {
  return (
    <HistoryReadingPage title="文明对比文字版" href="/human-history/civilizations">
      <p>雷达图的六个维度均按十分制展示。</p>
      {CIVILIZATIONS.map((civilization) => (
        <section key={civilization.id}>
          <h2 className="font-display text-xl">{civilization.name}</h2>
          <p>
            {civilization.founded}至{civilization.ended} · 鼎盛于{civilization.peak} · 首都为
            {civilization.capital}
          </p>
          <p>{civilization.fact}</p>
          <dl className="grid grid-cols-2">
            {DIMENSIONS.map(({ key, label }) => (
              <div key={key}>
                <dt className="inline">{label}</dt>{" "}
                <dd className="inline">{civilization.scores[key]} / 10</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </HistoryReadingPage>
  );
}
