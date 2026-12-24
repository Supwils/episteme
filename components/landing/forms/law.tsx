import Link from "next/link";
import { SourceFigure } from "./SourceFigure";
import type { LandingForm } from "./types";

/** 立法法（2023 修正）第二章第五节第六十五条的前两款，原文照录；法律文本不受著作权保护。 */
const STATUTE = [
  { name: "章", heading: true, text: "第二章　法律" },
  { name: "节", heading: true, text: "第五节　其他规定" },
  { name: "", text: "……" },
  {
    name: "条，第一款",
    article: "第六十五条",
    text: "法律根据内容需要，可以分编、章、节、条、款、项、目。",
  },
  {
    name: "第二款",
    text: "编、章、节、条的序号用中文数字依次表述，款不编序号，项的序号用中文数字加括号依次表述，目的序号用阿拉伯数字依次表述。",
  },
];

function StatuteSpecimen() {
  return (
    <figure className="law-statute">
      <blockquote>
        {STATUTE.map(({ name, article, heading, text }) => (
          <div key={text} data-heading={heading}>
            <span>{name}</span>
            <p>
              {article ? <strong>{article}</strong> : null}
              {text}
            </p>
          </div>
        ))}
      </blockquote>
      <figcaption>
        《中华人民共和国立法法》规定法律怎样分层编号。左边小字是注：款没有号码，另起一段就是一款，引用时写作「第六十五条第二款」。
      </figcaption>
    </figure>
  );
}

const NORMS = [
  { name: "宪法", maker: "全国人民代表大会" },
  { name: "法律", maker: "全国人大和它的常委会" },
  { name: "行政法规", maker: "国务院" },
  { name: "地方性法规、规章", maker: "地方人大、国务院部门、地方政府" },
];

function NormLadder() {
  return (
    <figure className="law-norms">
      <ol>
        {NORMS.map(({ name, maker }) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{maker}</span>
          </li>
        ))}
      </ol>
      <figcaption>
        中国法律的效力层级，上一级高于下一级。下面的规定不能同上面冲突，最下一层内部的先后另有规定。
        <Link href="/law/foundations/sources-of-law" prefetch={false}>
          读《法律渊源与效力层级》
        </Link>
      </figcaption>
    </figure>
  );
}

export const lawForm: LandingForm = {
  hero: (
    <>
      <StatuteSpecimen />
      <SourceFigure
        image="law-nix-hedden-opinion"
        alt="《美国判例汇编》第 307 页的扫描件，页眉是案名 Nix v. Hedden，正文是法院意见的英文原文。"
        caption="番茄是水果还是蔬菜？一八九三年，法院要为关税作出判断。"
        href="/law/foundations/statutory-interpretation"
        sizes="(min-width: 1024px) 34rem, 100vw"
      />
    </>
  ),
  spine: <NormLadder />,
};
