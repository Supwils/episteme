import type { ReactNode } from "react";
import type { LandingForm } from "./types";

/**
 * 语言学 taken apart. The third tone keeps only its low fall before a second tone,
 * so 语 is 21 here rather than the citation form 214. Tone heights use Chao's five levels.
 */
const SYLLABLES = [
  { character: "语", pinyin: "yǔ", ipa: "y", tone: [2, 1], gloss: "话语" },
  { character: "言", pinyin: "yán", ipa: "jɛn", tone: [3, 5], gloss: "说话" },
  { character: "学", pinyin: "xué", ipa: "ɕɥɛ", tone: [3, 5], gloss: "学问" },
];

const level = (value: number) => 70 - value * 12;

const wordAnalysis = (
  <figure className="word-layers">
    <table>
      <caption>把“语言学”这个词一层一层拆开</caption>
      <tbody>
        <tr>
          <th scope="row">汉字</th>
          {SYLLABLES.map(({ character }) => (
            <td key={character} className="word-layers__character">
              {character}
            </td>
          ))}
        </tr>
        <tr>
          <th scope="row">拼音</th>
          {SYLLABLES.map(({ character, pinyin }) => (
            <td key={character} lang="zh-Latn">
              {pinyin}
            </td>
          ))}
        </tr>
        <tr>
          <th scope="row">国际音标</th>
          {SYLLABLES.map(({ character, ipa, tone }) => (
            <td key={character} lang="zh-fonipa">
              [{ipa}
              <sup>{tone.join("")}</sup>]
            </td>
          ))}
        </tr>
        <tr>
          <th scope="row">
            声调 <small>分五度，5 最高</small>
          </th>
          {SYLLABLES.map(({ character, tone: [from = 0, to = 0] }) => (
            <td key={character}>
              <svg viewBox="0 0 120 70" role="img" aria-label={`从 ${from} 度到 ${to} 度`}>
                <path
                  className="word-layers__staff"
                  d="M8 10H112M8 22H112M8 34H112M8 46H112M8 58H112"
                />
                <path d={`M24 ${level(from)}L96 ${level(to)}`} />
              </svg>
            </td>
          ))}
        </tr>
        <tr>
          <th scope="row">语素义</th>
          {SYLLABLES.map(({ character, gloss }) => (
            <td key={character}>{gloss}</td>
          ))}
        </tr>
        <tr className="word-layers__structure">
          <th scope="row">构词</th>
          <td colSpan={2}>语言</td>
          <td>学</td>
        </tr>
        <tr className="word-layers__structure">
          <th scope="row" aria-hidden="true" />
          <td colSpan={3}>语言学</td>
        </tr>
      </tbody>
    </table>
    <figcaption>“语”单念先降后升，记作 214；后面跟着第二声的“言”，就只降不升，记作 21。</figcaption>
  </figure>
);

/** Interlinear lines follow the Leipzig rules: one gloss under each word, DE for the particle. */
const WORDS = [
  ["有限", "yǒuxiàn", "limited"],
  ["的", "de", "DE"],
  ["词", "cí", "word"],
  ["组成", "zǔchéng", "form"],
  ["无限", "wúxiàn", "unlimited"],
  ["的", "de", "DE"],
  ["句子", "jùzi", "sentence"],
];

type Phrase = { label: string; depth: number; children: (Phrase | number)[] };
const modified = (depth: number, first: number): Phrase => ({
  label: "名词短语",
  depth,
  children: [{ label: "定语", depth: depth + 1, children: [first, first + 1] }, first + 2],
});
const SENTENCE: Phrase = {
  label: "句子",
  depth: 0,
  children: [modified(1, 0), { label: "动词短语", depth: 1, children: [3, modified(2, 4)] }],
};

const DEPTH = 4;
const nodes: { label: string; x: number; depth: number }[] = [];
const edges: string[] = [];
/** Returns the horizontal centre of a phrase: midway between its two parts. */
function lay(part: Phrase | number): number {
  if (typeof part === "number") return part + 0.5;
  const xs = part.children.map(lay);
  const x = xs.reduce((sum, value) => sum + value, 0) / xs.length;
  part.children.forEach((child, i) => {
    const depth = typeof child === "number" ? DEPTH : child.depth;
    edges.push(`M${x} ${part.depth}L${xs[i]} ${depth}`);
  });
  nodes.push({ label: part.label, x, depth: part.depth });
  return x;
}
lay(SENTENCE);

const sentenceTree = (
  <figure className="syntax">
    <div className="syntax__sheet">
      <div
        className="syntax__tree"
        role="img"
        aria-label="句子分成名词短语“有限的词”和动词短语“组成无限的句子”；动词短语又分成“组成”和名词短语“无限的句子”。"
      >
        <svg viewBox={`0 0 ${WORDS.length} ${DEPTH}`} preserveAspectRatio="none">
          <path d={edges.join("")} />
        </svg>
        {nodes.map(({ label, x, depth }) => (
          <span
            key={x}
            style={{ left: `${(x / WORDS.length) * 100}%`, top: `${(depth / DEPTH) * 100}%` }}
          >
            {label}
          </span>
        ))}
      </div>
      <ol className="syntax__words">
        {WORDS.map(([word, pinyin, gloss], index) => (
          <li key={index}>
            <strong>{word}</strong>
            <span lang="zh-Latn">{pinyin}</span>
            <span lang="en">{gloss}</span>
          </li>
        ))}
      </ol>
    </div>
    <figcaption>
      <span lang="en">‘Finitely many words form infinitely many sentences.’</span>
      　先看哪些词结合得更紧，再逐词注音、对译。DE 代表“的”。
    </figcaption>
  </figure>
);

const MARKS: Record<string, ReactNode> = {
  // The IPA vowel chart: front to back, close to open.
  声音与手势: (
    <svg viewBox="0 0 150 100" className="ipa-chart">
      <path d="M26 14H128V86H76ZM43 38H128M59 62H128M77 14L102 86" />
      <text x="8" y="19">
        i
      </text>
      <text x="134" y="19">
        u
      </text>
      <text x="25" y="43">
        e
      </text>
      <text x="134" y="43">
        o
      </text>
      <text x="62" y="93">
        a
      </text>
      <text x="134" y="91">
        ɑ
      </text>
    </svg>
  ),
  词句与意义: (
    <svg viewBox="0 0 150 100">
      <path d="M94 8L62 42M94 8L126 72M62 42L30 72M62 42L78 72" />
      <text x="22" y="92">
        语
      </text>
      <text x="70" y="92">
        言
      </text>
      <text x="118" y="92">
        学
      </text>
    </svg>
  ),
  习得与心智: (
    <span lang="en">
      a wug
      <br />
      two wug<b>s</b>
    </span>
  ),
  "历史、类型与社会": (
    <span lang="en">
      <i>p</i>ater
      <br />
      <i>f</i>ather
    </span>
  ),
  文字系统: (
    <span>
      A ع क
      <br />か 木
    </span>
  ),
  // A waveform over a segmented tier, as in an annotation program.
  方法与前沿: (
    <svg viewBox="0 0 150 100">
      <path d="M4 32L8 28L12 38L16 16L20 50L24 12L28 52L32 18L36 44L40 30L46 32L52 24L56 42L60 8L64 56L68 6L72 58L76 12L80 50L84 22L88 40L94 32L98 28L102 36L106 26L110 38L114 14L118 50L122 16L126 46L130 24L134 38L140 30L146 32M4 66H146V92H4ZM43 6V92M91 6V92" />
      <text x="16" y="85">
        语
      </text>
      <text x="59" y="85">
        言
      </text>
      <text x="110" y="85">
        学
      </text>
    </svg>
  ),
};

export const linguisticsForm: LandingForm = {
  hero: wordAnalysis,
  spine: sentenceTree,
  sectionMark: (section) => MARKS[section.label],
};
