import {
  BATTLES,
  CITIES,
  CIVILIZATIONS,
  MIGRATIONS,
  TRADE_ROUTES,
} from "@/subjects/history/lib/historical-map-data";
import { formatYear } from "@/subjects/history/lib/format-year";
import { HistoryReadingPage } from "../../components/HistoryReadingPage";

export const metadata = { title: "历史地图文字版 — 人类历史" };

const civilizations = new Map(
  CIVILIZATIONS.map((civilization) => [civilization.id, civilization.name])
);

const layers = [
  { title: "文明", records: CIVILIZATIONS },
  { title: "城市", records: CITIES },
  { title: "贸易路线", records: TRADE_ROUTES },
  {
    title: "战役",
    records: BATTLES.map((battle) => ({ ...battle, startYear: battle.year, endYear: battle.year })),
  },
  { title: "迁徙", records: MIGRATIONS },
];

export default function MapReadingPage() {
  return (
    <HistoryReadingPage title="历史地图文字版" href="/human-history/map">
      <p>各类条目按起始年份排列。战役标出发生年份，其他条目标出地图资料中的起止年份。</p>
      {layers.map(({ title, records }) => (
        <section key={title}>
          <h2 className="font-display text-xl">{title}</h2>
          <ul>
            {[...records]
              .sort((a, b) => a.startYear - b.startYear)
              .map((record) => (
                <li key={record.id}>
                  <strong>{record.name}</strong>
                  {"civilization" in record && `（${civilizations.get(record.civilization)}）`}
                  {" · "}
                  {formatYear(record.startYear)}
                  {record.endYear !== record.startYear && ` 至 ${formatYear(record.endYear)}`}
                </li>
              ))}
          </ul>
        </section>
      ))}
    </HistoryReadingPage>
  );
}
