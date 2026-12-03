import { VisualFigure } from "./VisualFigure";
import styles from "./visual-figure.module.css";

const results = [
  [1, 3.6],
  [2, 13.6],
  [3, 31.8],
  [4, 35.1],
  [6, 35.2],
  [7, 37.1],
  [9, 35.1],
  [15, 31.2],
] as const;

const axisMax = 40;

export function AschFigure() {
  return (
    <VisualFigure
      id="compare-majority-sizes"
      title="从两人到三人，判断错误率上升了多少？"
      instruction="每行是一种实验条件。百分比按该条件下的关键作答次数计算，比较的是所有对手一致答错的情况。"
      sources={[
        {
          href: "https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Influence_Compliance/Asch_1955_Opinions_and_social_pressure.pdf#page=6",
          label: "Solomon Asch · 1955 年报告原图与图注，第 6 个 PDF 页",
        },
      ]}
    >
      <div className={styles.scale} aria-hidden="true">
        <span>0%</span>
        <span>{axisMax}%</span>
      </div>
      <ul className={styles.bars} aria-label="持相同错误答案的人数与对应错误率">
        {results.map(([opponents, percentage]) => (
          <li key={opponents}>
            <span>{opponents} 人</span>
            <span className={styles.barTrack} aria-hidden="true">
              <span style={{ inlineSize: `${(percentage / axisMax) * 100}%` }} />
            </span>
            <strong>{percentage.toFixed(1)}%</strong>
          </li>
        ))}
      </ul>
    </VisualFigure>
  );
}
