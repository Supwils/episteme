import type { ReactNode } from "react";
import type { LandingForm } from "./types";

/**
 * Du Fu, 春望. One digit per character, 0 = 平, 1 = 仄, by the 平水韵 tone
 * classes: 国木别月白欲不 are entering-tone characters, 更 is the falling-tone
 * adverb and 胜 the level-tone verb.
 */
const COUPLETS = [
  {
    lines: [
      ["国破山河在", "11001"],
      ["城春草木深", "00110"],
    ],
    note: "国破了，山河还在；春到了，城里长满草木。哪些变了，哪些没变？",
  },
  {
    lines: [
      ["感时花溅泪", "10011"],
      ["恨别鸟惊心", "11100"],
    ],
    note: "落泪、惊心的是人，还是花和鸟？两种读法都要回到上下文核对。",
  },
  {
    lines: [
      ["烽火连三月", "01001"],
      ["家书抵万金", "00110"],
    ],
    note: "上一联的「恨别」，到这里落在一封家书上。",
  },
  {
    lines: [
      ["白头搔更短", "10011"],
      ["浑欲不胜簪", "01100"],
    ],
    note: "「白」今天读第二声，在旧诗里是入声，归仄。",
  },
] as const;

function Line({ text, tones }: { text: string; tones: string }) {
  const last = text.length - 1;
  return (
    <p>
      {[...text].map((char, index) => (
        <ruby key={index}>
          {char}
          <rt aria-hidden="true">{tones[index] === "1" ? "●" : index === last ? "◎" : "○"}</rt>
        </ruby>
      ))}
    </p>
  );
}

const FEET = [
  ["The cur", "× /"],
  ["few tolls", "× /"],
  ["the knell", "× /"],
  ["of part", "× /"],
  ["ing day", "× /"],
];

function Leaf() {
  return (
    <figure className="lit-leaf">
      <div className="lit-leaf__page" lang="zh-Hans">
        <p className="lit-leaf__title">
          春望　<span>杜甫</span>
        </p>
        {COUPLETS.map((couplet) => (
          <div key={couplet.note} className="lit-couplet">
            <small>{couplet.note}</small>
            <div>
              {couplet.lines.map(([text, tones]) => (
                <Line key={text} text={text} tones={tones} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption>
        ○ 平声　● 仄声　◎ 韵脚，“深、心、金、簪”同押侵韵。平仄按平水韵标。
        <span className="lit-verse" lang="en">
          {FEET.map(([foot, marks]) => (
            <ruby key={foot}>
              {foot}
              <rt aria-hidden="true">{marks}</rt>
            </ruby>
          ))}
        </span>
        英语诗数的是轻重：× 轻，/ 重，一轻一重为一步，这行共五步。格雷《墓园挽歌》第一行。
      </figcaption>
    </figure>
  );
}

const HEXAMETER = [
  ["Μῆνιν ἄ", "— ˘ ˘"],
  ["ειδε θε", "— ˘ ˘"],
  ["ὰ Πη", "— —"],
  ["ληϊά", "— ˘ ˘"],
  ["δεω Ἀχι", "— ˘ ˘"],
  ["λῆος", "— —"],
];

/** One passage per step, each carrying the reader's or editor's mark it teaches. */
const PASSAGES: { text: ReactNode; source: string }[] = [
  {
    text: (
      <>
        国王死了，随后王后死了。
        <br />
        国王死了，随后王后<em>因悲伤</em>而死。
      </>
    ),
    source: "福斯特用来区分故事与情节的两句话，1927 年",
  },
  {
    text: (
      <>
        白日<i>｜</i>依山尽，
        <br />
        黄河<i>｜</i>入海流。
      </>
    ),
    source: "王之涣《登鹳雀楼》，五言句读到第二字后稍停",
  },
  {
    text: (
      <span className="lit-verse" lang="grc">
        {HEXAMETER.map(([foot, marks]) => (
          <ruby key={foot}>
            {foot}
            <rt aria-hidden="true">{marks}</rt>
          </ruby>
        ))}
      </span>
    ),
    source: "《伊利亚特》第一行，六个音步。— 长音节，˘ 短音节",
  },
  {
    text: (
      <>
        她把第一把钥匙放进抽屉，第二把<u>留</u>在桌上。
      </>
    ),
    source: "把“留”换成“忘”或“摆”，这句话就变了",
  },
  {
    text: (
      <>
        <del>固定的十五部共同书单</del>
        <br />
        <ins>共同读物由任课教师每年商定</ins>
      </>
    ),
    source: "斯坦福大学 1988 年修改一年级必修课",
  },
];

function Passages() {
  return (
    <div className="lit-passages">
      {PASSAGES.map(({ text, source }) => (
        <blockquote key={source}>
          <p>{text}</p>
          <small>{source}</small>
        </blockquote>
      ))}
    </div>
  );
}

export const literatureForm: LandingForm = { hero: <Leaf />, spine: <Passages /> };
