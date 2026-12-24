import type { ReactNode } from "react";
import type { LandingForm } from "./types";

/* How sacred texts are set out: the forms of the book, and where commentary sits on the
   page. Every form names more than one tradition, and none stands for the subject. */

const line = (x: number, y: number, width: number) => `M${x} ${y}h${width}`;
const lines = (x: number, width: number, from: number, to: number, step: number) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) =>
    line(x, from + i * step, width)
  ).join("");

const LEAVES = [18, 44, 70];

const BOOKS: { name: string; used: string; drawing: ReactNode }[] = [
  {
    name: "卷轴",
    used: "犹太会堂诵读的《托拉》，敦煌藏经洞里的许多佛经",
    drawing: (
      <>
        <path
          className="tint"
          d="M46 34h26v52H46zM80 34h26v52H80zM114 34h26v52h-26zM148 34h26v52h-26z"
        />
        <path d="M32 26H188M32 94H188" />
        <path
          className="paper"
          d="M12 20V100C12 105 32 105 32 100V20M188 20V100C188 105 208 105 208 100V20"
        />
        <ellipse className="paper" cx="22" cy="20" rx="10" ry="4" />
        <ellipse className="paper" cx="198" cy="20" rx="10" ry="4" />
        <path d="M17 20C18 17 27 18 26 21M193 20C194 17 203 18 202 21" />
      </>
    ),
  },
  {
    name: "册子本",
    used: "基督教的《西奈抄本》，许多《古兰经》抄本",
    drawing: (
      <>
        <path d="M22 32V104C52 96 88 96 110 106C132 96 168 96 198 104V32M22 100C52 92 88 92 110 102C132 92 168 92 198 100" />
        <path
          className="paper"
          d="M110 26C90 15 52 15 26 24V96C52 87 90 87 110 98C130 87 168 87 194 96V24C168 15 130 15 110 26V98"
        />
        <path
          className="tint"
          d="M42 32C60 28 80 29 94 34V80C80 75 60 74 42 78ZM178 32C160 28 140 29 126 34V80C140 75 160 74 178 78Z"
        />
      </>
    ),
  },
  {
    name: "贝叶",
    used: "南亚和东南亚的佛教、印度教、耆那教典籍",
    drawing: (
      <>
        {LEAVES.map((y, index) => (
          <g key={y}>
            <rect className="paper" x={8 + index * 5} y={y} width="190" height="21" rx="3" />
            <path
              className="thin"
              d={[6, 10.5, 15]
                .map((dy) =>
                  [18, 80, 156].map((x) => line(x + index * 5, y + dy, x === 80 ? 56 : 34)).join("")
                )
                .join("")}
            />
            <circle cx={66 + index * 5} cy={y + 10.5} r="2.5" />
            <circle cx={146 + index * 5} cy={y + 10.5} r="2.5" />
          </g>
        ))}
        <path d="M66 28C62 40 67 46 71 54C67 66 72 72 76 80M146 28C142 40 147 46 151 54C147 66 152 72 156 80" />
        <rect className="tint" x="20" y="98" width="190" height="8" rx="2" />
      </>
    ),
  },
  {
    name: "经折装",
    used: "宋代以后的许多汉文佛经，明代刊刻的《道藏》",
    drawing: (
      <>
        <path
          className="paper"
          d="M14 22L46 36 78 22 110 36 142 22 174 36 206 22V88L174 102 142 88 110 102 78 88 46 102 14 88Z"
        />
        <path
          className="tint"
          d="M46 36L78 22V88L46 102ZM110 36L142 22V88L110 102ZM174 36L206 22V88L174 102Z"
        />
        <path d="M46 36V102M78 22V88M110 36V102M142 22V88M174 36V102" />
        <path className="board" d="M14 21V89M206 21V89" />
      </>
    ),
  },
];

function FormsOfTheBook() {
  return (
    <figure className="books">
      <ul>
        {BOOKS.map(({ name, used, drawing }) => (
          <li key={name}>
            <svg viewBox="0 0 220 112" aria-hidden="true">
              {drawing}
            </svg>
            <strong>{name}</strong>
            <span>{used}</span>
          </li>
        ))}
      </ul>
      <figcaption>经书的四种样子，每一种都有不止一个传统在用。</figcaption>
    </figure>
  );
}

/** Seven ruled columns: heavy strokes are scripture, the paired thin ones commentary. */
const COLUMNS = [
  [14, 60, 116],
  [14, 42, 150],
  [14, 84, 128],
  [14, 34, 96],
  [14, 70, 170],
  [14, 50, 108],
];

function CommentaryPages() {
  return (
    <div className="glosses">
      <figure>
        <svg viewBox="0 0 150 190" aria-hidden="true">
          <rect className="paper" x="2" y="2" width="146" height="186" />
          <path className="thin" d={lines(12, 58, 14, 44, 5) + lines(80, 58, 14, 44, 5)} />
          <path className="thin" d={lines(12, 30, 49, 139, 5) + lines(108, 30, 49, 139, 5)} />
          <path className="thin" d={lines(12, 58, 144, 176, 5) + lines(80, 58, 144, 176, 5)} />
          <path className="heavy" d={lines(52, 46, 58, 133, 12.5)} />
        </svg>
        <figcaption>
          <strong>注绕在四周</strong>
          《塔木德》印本、中世纪拉丁文《圣经》注本都这样排，也有《古兰经》抄本把经注写在四边。
        </figcaption>
      </figure>
      <figure>
        <svg viewBox="0 0 150 190" aria-hidden="true">
          <rect className="paper" x="2" y="2" width="146" height="186" />
          <rect x="7" y="7" width="136" height="176" />
          <path className="thin" d="M29.7 7V183M52.3 7V183M75 7V183M97.7 7V183M120.3 7V183" />
          {COLUMNS.map(([top = 0, turn = 0, end = 0], index) => {
            const x = 131.7 - index * 22.7;
            return (
              <g key={index}>
                <path className="heavy" d={`M${x} ${top}V${turn}M${x} ${end + 8}V176`} />
                <path
                  className="thin"
                  d={`M${x - 4} ${turn + 6}V${end}M${x + 4} ${turn + 6}V${end}`}
                />
              </g>
            );
          })}
        </svg>
        <figcaption>
          <strong>注夹在行间</strong>
          汉文经书的刻本，大字是正文，双行小字是注。
          <span className="glosses__here">右边的学习主线就这样排，从右往左读。</span>
        </figcaption>
      </figure>
    </div>
  );
}

export const religionForm: LandingForm = {
  hero: <FormsOfTheBook />,
  spine: <CommentaryPages />,
};
