"use client";

import { useId, useState } from "react";
import {
  ENDOWMENT,
  FINE_PER_TOKEN,
  playPublicGoods,
  RETURN_PER_TOKEN,
  type PublicGoodsRound,
} from "@/subjects/economics/lib/public-goods";
import "@/subjects/economics/components/visualizations/lab-controls.css";

const PLAYERS = [
  { name: "你", habit: "由你决定" },
  { name: "阿跟", habit: "照着别人上一轮的平均数投" },
  { name: "小随", habit: "照着别人上一轮的平均数投" },
  { name: "老算", habit: "只算自己哪样得到最多" },
] as const;
const ROUNDS = 10;
const CHART = { width: 320, height: 110, left: 24, bottom: 92, top: 10 };

const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0);

/** Average gift in each round, on a fixed scale of ten rounds. */
function GiftHistory({ rounds }: { rounds: readonly PublicGoodsRound[] }) {
  const { width, height, left, bottom, top } = CHART;
  const step = (width - left - 16) / (ROUNDS - 1);
  const y = (tokens: number) => bottom - (tokens / ENDOWMENT) * (bottom - top);
  const points = rounds.map(({ gifts }, index) => ({
    x: Number((left + 8 + index * step).toFixed(1)),
    y: Number(y(sum(gifts) / gifts.length).toFixed(1)),
  }));
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full"
      role="img"
      aria-label={`每轮平均投入：${rounds.map(({ gifts }) => (sum(gifts) / 4).toFixed(1)).join("、") || "还没有开始"}`}
    >
      {[0, 10, 20].map((tokens) => (
        <g key={tokens}>
          <line
            x1={left}
            x2={width - 4}
            y1={y(tokens)}
            y2={y(tokens)}
            stroke="var(--color-border-subtle)"
          />
          <text
            x={left - 5}
            y={y(tokens) + 3}
            textAnchor="end"
            fontSize={9}
            fill="var(--color-fg-muted)"
          >
            {tokens}
          </text>
        </g>
      ))}
      <polyline
        points={points.map((point) => `${point.x},${point.y}`).join(" ")}
        fill="none"
        stroke="var(--color-accent-gold)"
        strokeWidth={1.8}
      />
      {points.map((point) => (
        <circle key={point.x} cx={point.x} cy={point.y} r={3} fill="var(--color-accent-gold)" />
      ))}
      <text x={width - 4} y={height - 4} textAnchor="end" fontSize={9} fill="var(--color-fg-muted)">
        轮次（共 {ROUNDS} 轮）
      </text>
    </svg>
  );
}

function explain(last: PublicGoodsRound | undefined, fined: boolean): string {
  if (!last) return "先选一个数字，投出第一轮。";
  const [yours, , , countersPayoff] = last.payoffs;
  if (fined) {
    return "有了罚款，留下 1 枚省 0.6 枚，却要罚掉 0.7 枚。连只算自己的老算也改为全部投入。";
  }
  if (countersPayoff > yours + 0.05) {
    return `老算一枚也没投，得到 ${countersPayoff.toFixed(1)} 枚，比你多 ${(countersPayoff - yours).toFixed(1)} 枚。这就是搭便车。`;
  }
  return "你和老算一样，一枚也没有投。再过几轮，跟着别人投的两位也会停下来。";
}

export function PublicGoodsGame() {
  const [gift, setGift] = useState(10);
  const [fined, setFined] = useState(false);
  const [rounds, setRounds] = useState<PublicGoodsRound[]>([]);
  const giftId = useId();
  const last = rounds.at(-1);
  const finished = rounds.length === ROUNDS;
  const total = sum(rounds.map(({ payoffs }) => payoffs[0]));

  return (
    <div className="chart-container">
      <h3 className="font-display text-fg-primary mb-2 text-lg font-semibold">公共品博弈</h3>
      <p className="text-fg-secondary mb-4 text-sm leading-relaxed">
        四个人每轮各有 {ENDOWMENT} 枚筹码。往公共箱投 1 枚，四个人每人都得到 {RETURN_PER_TOKEN}{" "}
        枚，投的人自己净亏 0.6 枚。四人全投，每人得 32 枚；四人全不投，每人只有 {ENDOWMENT} 枚。
      </p>

      <label htmlFor={giftId} className="data-label">
        这一轮投多少枚：{gift}
      </label>
      <input
        id={giftId}
        type="range"
        min={0}
        max={ENDOWMENT}
        value={gift}
        onChange={(event) => setGift(Number(event.target.value))}
        className="sim-slider"
      />
      <label className="text-fg-secondary mt-3 flex min-h-11 items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={fined}
          onChange={(event) => setFined(event.target.checked)}
          className="accent-accent-gold h-4 w-4"
        />
        加一条规则：每留下 1 枚，罚掉 {FINE_PER_TOKEN} 枚
      </label>
      <div className="my-4 flex flex-wrap gap-3">
        <button
          type="button"
          disabled={finished}
          onClick={() =>
            setRounds((previous) => [...previous, playPublicGoods(gift, previous.at(-1), fined)])
          }
          className="sim-button disabled:opacity-50"
        >
          {finished ? "十轮已结束" : `投出第 ${rounds.length + 1} 轮`}
        </button>
        <button type="button" onClick={() => setRounds([])} className="sim-button opacity-70">
          重新开始
        </button>
      </div>

      <p className="text-fg-primary mb-4 text-sm leading-relaxed" role="status">
        {explain(last, fined)}
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <table className="text-fg-secondary w-full text-sm tabular-nums">
          <caption className="text-fg-primary mb-1 text-left">
            {last ? `第 ${rounds.length} 轮的结果` : "四位玩家"}
          </caption>
          <thead>
            <tr className="border-border-faint border-b">
              <th scope="col" className="py-1 text-left font-normal">
                玩家
              </th>
              <th scope="col" className="py-1 text-right font-normal">
                投入
              </th>
              <th scope="col" className="py-1 text-right font-normal">
                得到
              </th>
            </tr>
          </thead>
          <tbody>
            {PLAYERS.map(({ name, habit }, index) => (
              <tr key={name} className="border-border-faint border-b">
                <th scope="row" className="py-1.5 text-left font-normal">
                  <span className="text-fg-primary">{name}</span>
                  <span className="text-fg-muted block text-xs">{habit}</span>
                </th>
                <td className="py-1.5 text-right">{last?.gifts[index] ?? "—"}</td>
                <td className="py-1.5 text-right">{last?.payoffs[index]?.toFixed(1) ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div>
          <p className="text-fg-primary mb-1 text-sm">四人平均投入</p>
          <GiftHistory rounds={rounds} />
          <p className="text-fg-secondary mt-2 text-sm tabular-nums">
            你累计得到 {total.toFixed(1)} 枚。如果每一轮四人都全部投入，应当是 {rounds.length * 32}{" "}
            枚。
          </p>
        </div>
      </div>
      <p className="text-fg-muted mt-4 text-xs leading-relaxed">
        筹码的算法取自 Fehr 与 Gächter
        的实验。三位对手的习惯和罚款规则是为演示设定的，真人的反应会更多样。
      </p>
    </div>
  );
}
