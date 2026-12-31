import type { LandingForm } from "./types";

/**
 * A Turing machine that adds one to a binary number, run on 1011. It starts on
 * the last digit in state 进位 and needs three rules: 1 → write 0, move left;
 * 0 → write 1, halt; blank → write 1, halt. 11 + 1 = 12 = 1100.
 */
const TRACE = [
  { cells: "  1011 ", head: 5, note: "开始，停在最后一位" },
  { cells: "  1010 ", head: 4, wrote: 5, note: "读到 1：写 0，左移一格" },
  { cells: "  1000 ", head: 3, wrote: 4, note: "又读到 1：写 0，左移一格" },
  { cells: "  1100 ", head: 3, wrote: 3, note: "读到 0：写 1，停机" },
];

function Machine() {
  return (
    <figure className="cs-machine">
      <figcaption>
        <strong>三条规则，给二进制数加 1</strong>
        <span>机器一次只看纸带上的一格。1011 变成 1100，就是 11 加 1 得 12。</span>
        <svg
          viewBox="0 0 360 180"
          role="img"
          aria-label="状态图。在“进位”状态：读到 1，写 0 并左移一格，留在“进位”；读到 0 或空格，写 1，转到“停机”。"
        >
          <path d="M2 120H38M30 115L38 120L30 125" />
          <circle cx="78" cy="120" r="38" />
          <path d="M54 90C38 28 118 28 102 90M106.5 80.5L102 90L95 82.5" />
          <path d="M116 120H280M272 115L280 120L272 125" />
          <circle cx="320" cy="120" r="38" />
          <circle cx="320" cy="120" r="32" />
          <text x="78" y="126">
            进位
          </text>
          <text x="320" y="126">
            停机
          </text>
          <text x="78" y="28">
            读 1：写 0，左移
          </text>
          <text x="198" y="108">
            读 0：写 1
          </text>
          <text x="198" y="144">
            读空格：写 1
          </text>
        </svg>
      </figcaption>
      <ol>
        {TRACE.map((row, index) => (
          <li key={index}>
            <span className="cs-tape" aria-hidden="true">
              {[...row.cells].map((cell, at) => (
                <span
                  key={at}
                  data-head={at === row.head ? "" : undefined}
                  data-wrote={at === row.wrote ? "" : undefined}
                >
                  {cell}
                </span>
              ))}
            </span>
            <span>
              {row.note}
              <span className="sr-only">。纸带：{row.cells.trim()}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** "V11" → V with a real subscript; Unicode subscript digits set too loosely. */
const columns = (text: string) =>
  text.split(/(?<=V)(\d+)/).map((part, at) => (at % 2 ? <sub key={at}>{part}</sub> : part));

/** Operations 1–4 of the table in Lovelace's Note G, upper indices left out. */
const NOTE_G = [
  ["×", "V2 × V3", "V4，V5，V6", "2n"],
  ["−", "V4 − V1", "V4", "2n − 1"],
  ["+", "V5 + V1", "V5", "2n + 1"],
  ["÷", "V5 ÷ V4", "V11", "(2n − 1) ÷ (2n + 1)"],
];

function NoteG() {
  return (
    <div className="cs-note" role="region" aria-label="注 G 的运算表，窄屏可横向滚动" tabIndex={0}>
      <table>
        <thead>
          <tr>
            {["步", "运算", "取哪几列的数", "存到哪一列", "得到"].map((head) => (
              <th key={head} scope="col">
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {NOTE_G.map((row, index) => (
            <tr key={index}>
              <th scope="row">{index + 1}</th>
              {row.map((cell, at) => (
                <td key={at}>{columns(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        1843 年，洛夫莱斯在注释 G 里列出一张运算表，这是前四步，上标从略。V 是分析机里存数的列。第 4
        步原表把除号两边写反了，照“得到”一栏应是 {columns("V4 ÷ V5")}。
      </p>
    </div>
  );
}

export const computerScienceForm: LandingForm = {
  hero: <Machine />,
  spine: <NoteG />,
  // The section's real address on this site.
  sectionMark: (section) => section.href.split("/").at(-1),
};
