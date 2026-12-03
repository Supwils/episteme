import { VisualFigure, VisualSteps } from "./VisualFigure";
import styles from "./visual-figure.module.css";

const intervals = [
  { name: "晨星可见", days: 236 },
  { name: "较长的不可见期", days: 90 },
  { name: "昏星可见", days: 250 },
  { name: "较短的不可见期", days: 8 },
];

export function VenusTableFigure() {
  let elapsed = 0;
  const steps = intervals.map(({ name, days }, selected) => {
    const before = elapsed;
    elapsed += days;
    return {
      title: name,
      text: `这栏记录了 ${days} 天。把它加到上一栏的累计值，就能读出第 46 页第 19 行的对应数字。`,
      media: (
        <div>
          <div className={styles.duration} aria-hidden="true">
            {intervals.map(({ name, days }, index) => (
              <span
                key={name}
                style={{ flexGrow: days }}
                data-active={index === selected || undefined}
              />
            ))}
          </div>
          <div className={styles.readout}>
            {before} + {days} = {elapsed} 天
          </div>
        </div>
      ),
    };
  });
  return (
    <VisualFigure
      id="read-the-venus-table"
      title="把四栏日数加成一轮：584 天"
      instruction="展开一栏，核对该段占全轮的比例。长度按抄本所列日数绘制，显示的是表定时长。"
      sources={[
        {
          href: "https://www.slub-dresden.de/en/explore/manuscripts/the-dresden-maya-codex/content",
          label: "德累斯顿馆藏 · 金星表原件入口",
        },
        {
          href: "https://www.scielo.org.mx/scielo.php?lng=es&nrm=iso&pid=S0185-25742020000200095&script=sci_arttext_plus&tlng=en#:~:text=236%2C%20326%2C%20576",
          label: "原论文表 1 · 第 46 页转录",
        },
      ]}
    >
      <VisualSteps group="read-the-venus-table" steps={steps} />
    </VisualFigure>
  );
}
