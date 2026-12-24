import Link from "next/link";
import type { ReactNode } from "react";
import type { LandingForm } from "./types";

type Tip = { name: string; group: string; href: string; extinct?: boolean };
/** `x` is the node's depth in percent; `trait` is a shared derived trait on the branch leading to it. */
type Split = { x: number; trait?: string; children: [Clade, Clade] };
type Clade = Tip | Split;

const species = (name: string, group: string, id: string, extinct = false): Tip => ({
  name,
  group,
  href: `/life-science/species/${id}`,
  extinct,
});

/**
 * Accepted topology for these thirteen lineages. Branches are rotated so the tree
 * does not read as a ladder that ends at us.
 */
const TREE: Clade = {
  x: 3,
  children: [
    {
      x: 10,
      children: [
        {
          x: 25,
          trait: "细胞核",
          children: [
            {
              x: 72,
              trait: "维管束",
              children: [
                species("银杏", "种子植物", "ginkgo"),
                species("鳞木", "石松类", "lepidodendron", true),
              ],
            },
            {
              x: 32,
              children: [
                {
                  x: 39,
                  children: [
                    {
                      x: 57,
                      trait: "左右对称",
                      children: [
                        {
                          x: 80,
                          children: [
                            species("章鱼", "软体动物", "octopus"),
                            species("蜜蜂", "节肢动物", "honeybee"),
                          ],
                        },
                        {
                          x: 68,
                          trait: "四肢",
                          children: [
                            {
                              x: 78,
                              trait: "羊膜",
                              children: [
                                {
                                  x: 90,
                                  trait: "乳腺",
                                  children: [
                                    species("蓝鲸", "哺乳动物", "blue-whale"),
                                    species("智人", "哺乳动物", "homo-sapiens"),
                                  ],
                                },
                                {
                                  x: 90,
                                  trait: "叉骨",
                                  children: [
                                    species("霸王龙", "兽脚类恐龙", "tyrannosaurus", true),
                                    species("始祖鸟", "兽脚类恐龙", "archaeopteryx", true),
                                  ],
                                },
                              ],
                            },
                            species("美西螈", "两栖动物", "axolotl"),
                          ],
                        },
                      ],
                    },
                    species("珊瑚", "刺胞动物", "coral"),
                  ],
                },
                species("蜜环菌", "真菌", "honey-fungus"),
              ],
            },
          ],
        },
        { name: "古菌", group: "古菌域", href: "/life-science/tree" },
      ],
    },
    species("蓝细菌", "细菌域", "cyanobacteria"),
  ],
};

const tips: Tip[] = [];
const traits: { text: string; x: number; y: number }[] = [];
let branches = "";

/** Returns the clade's row centre and adds its stem, drawn from `from` to its own node. */
function trace(clade: Clade, from: number): number {
  if ("name" in clade) {
    tips.push(clade);
    const y = tips.length - 0.5;
    branches += `M${from} ${y}H100`;
    return y;
  }
  const [a, b] = clade.children.map((child) => trace(child, clade.x)) as [number, number];
  const y = (a + b) / 2;
  branches += `M${clade.x} ${a}V${b}M${from} ${y}H${clade.x}`;
  if (clade.trait) traits.push({ text: clade.trait, x: (from + clade.x) / 2, y });
  return y;
}
trace(TREE, 0);

const row = (y: number) => `${(y / tips.length) * 100}%`;

const cladogram = (
  <figure className="life-tree">
    <div className="life-tree__plot">
      <div className="life-tree__branches" aria-hidden="true">
        <svg viewBox={`0 0 100 ${tips.length}`} preserveAspectRatio="none">
          <path d={branches} />
        </svg>
        {traits.map(({ text, x, y }) => (
          <span key={text} style={{ left: `${x}%`, top: row(y) }}>
            {text}
          </span>
        ))}
      </div>
      <ul>
        {tips.map(({ name, group, href, extinct }) => (
          <li key={name}>
            <Link href={href} prefetch={false}>
              {name}
              {extinct ? <abbr title="已灭绝">†</abbr> : null}
            </Link>
            <small>{group}</small>
          </li>
        ))}
      </ul>
    </div>
    <figcaption>
      每个分叉处是右边各支的共同祖先，短杠标出这些后代共有的特征。鸟和霸王龙是近亲，蘑菇离动物比离植物近。†
      表示已灭绝，枝条长短不代表时间。
    </figcaption>
  </figure>
);

const bell = (mean: number, height: number) =>
  Array.from({ length: 41 }, (_, i) => {
    const x = 10 + i * 4.5;
    const y = 112 - height * Math.exp(-((x - mean) ** 2) / 1152);
    return `${i ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }).join("");

const dots = (cx: number, cy: number, count: number, spread: number) =>
  Array.from({ length: count }, (_, i) => {
    const angle = i * 2.4;
    const radius = spread * Math.sqrt(i / count);
    return `M${(cx + radius * Math.cos(angle) * 1.25).toFixed(0)} ${(cy + radius * Math.sin(angle)).toFixed(0)}h0`;
  }).join("");

/** The evidence each step rests on, in the order of the spine. */
const PLATE: ReactNode[] = [
  // Two faunas on either side of a strait.
  <>
    <path d="M28 40Q52 18 78 34Q92 52 80 78Q66 108 40 98Q14 78 28 40ZM122 46Q146 24 170 40Q190 62 174 90Q150 112 128 94Q112 70 122 46Z" />
    <path className="life-plate__dash" d="M98 8Q110 60 98 122" />
    <path
      className="life-plate__dot"
      d="M44 48h0M62 44h0M40 68h0M58 66h0M70 62h0M50 86h0M136 80h0"
    />
    <path d="M142 46l5 9h-10zM162 54l5 9h-10zM146 66l5 9h-10zM166 76l5 9h-10zM152 88l5 9h-10zM70 80l5 9h-10z" />
  </>,
  // Directional selection: the whole distribution moves.
  <>
    <path d="M8 112H192" />
    <path className="life-plate__dash" d={`${bell(74, 82)}M74 112V24`} />
    <path className="life-plate__strong" d={`${bell(122, 82)}M122 112V24`} />
    <path d="M82 14H112M106 9L112 14L106 19" />
  </>,
  // One humerus, two forearm bones (muted), wrist, digits: bird wing, dolphin flipper, human arm.
  <>
    <path
      className="life-plate__bone"
      d="M34 8V38M22 86V96M34 82V104M34 109V122M46 82V92M100 8V22M82 58V68M91 56V67M91 72V82M91 87V96M91 101V110M91 115V122M100 56V66M100 71V81M100 86V95M109 58V66M109 71V78M118 58V64M166 8V38M146 84V92M146 97V103M156 86V95M156 100V107M156 112V117M166 86V96M166 101V109M166 114V120M176 86V95M176 100V107M176 112V117M186 88V95M186 100V104M186 109V112"
    />
    <path
      className="life-plate__bone life-plate__dot--faint"
      d="M28 46V72M40 46V72M94 30V44M106 30V44M160 46V72M172 46V72"
    />
  </>,
  // An unrooted tree; the filled nodes are the well-supported ones.
  <>
    <path d="M18 24L56 52L20 92M56 52L104 64L132 34L112 10M132 34L172 14M104 64L140 92L122 122M140 92L184 98" />
    <circle className="life-plate__fill" cx="56" cy="52" r="6" />
    <circle className="life-plate__fill" cx="104" cy="64" r="6" />
    <circle className="life-plate__fill" cx="132" cy="34" r="6" />
    <circle className="life-plate__open" cx="140" cy="92" r="6" />
  </>,
  // Each dot is one cell, placed near cells with similar gene activity.
  <>
    <path className="life-plate__dot" d={dots(50, 40, 26, 24)} />
    <path className="life-plate__dot life-plate__dot--faint" d={dots(138, 34, 20, 20)} />
    <path className="life-plate__dot life-plate__dot--small" d={dots(92, 92, 34, 26)} />
    <path className="life-plate__dot" d={dots(166, 92, 12, 15)} />
  </>,
];

const plate = (
  <div className="life-plate" aria-hidden="true">
    {PLATE.map((drawing, index) => (
      <svg key={index} viewBox="0 0 200 130">
        {drawing}
      </svg>
    ))}
  </div>
);

const MARKS: Record<string, ReactNode> = {
  // A pinned specimen above its label.
  物种图鉴: (
    <path d="M32 4V60M32 18a8 5 0 1 0 .1 0M32 28a9 9 0 1 0 .1 0M23 34L12 30M23 38L12 44M41 34L52 30M41 38L52 44M14 52H50V60H14Z" />
  ),
  // Range chart: most lineages stop at one horizon.
  大灭绝: <path d="M4 26H60M10 26V60M19 26V48M28 4V60M37 26V56M46 26V40M55 10V60" />,
  阅读路线: (
    <path d="M10 54Q10 36 30 36T50 12M10 54m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M45 10a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M26 36a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
  ),
  // A hand lens.
  科学家: <path d="M8 26a18 18 0 1 0 36 0a18 18 0 1 0 -36 0M39 39L58 58M17 24a10 10 0 0 1 9 -8" />,
  // Two strands facing each other.
  对话: (
    <path d="M18 4C18 20 46 18 46 32S18 44 18 60M46 4C46 20 18 18 18 32S46 44 46 60M20 10H44M22 24H42M22 40H42M20 54H44" />
  ),
  // A Punnett square.
  知识库: <path d="M16 16H60V60H16ZM38 16V60M16 38H60M27 4V10M49 4V10M4 27H10M4 49H10" />,
  // A stratigraphic column.
  进化时间线: (
    <path d="M18 4H46V60H18ZM18 14H46M18 22H46M18 38H46M18 50H46M24 30h4M34 30h4M24 44L30 50M34 38L44 48" />
  ),
  生命之树: (
    <path d="M4 34H16M16 14V54M16 14H60M16 54H30M30 44V60M30 44H42M30 60H60M42 36V50M42 36H60M42 50H60" />
  ),
  食物网: (
    <path d="M28 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M8 34a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M48 34a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M28 56a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M29 53L15 37M35 53L49 37M15 31L29 15M49 31L35 15M32 52V16M16 34H48" />
  ),
};

export const lifeScienceForm: LandingForm = {
  hero: cladogram,
  spine: plate,
  sectionMark: (section) => <svg viewBox="0 0 64 64">{MARKS[section.label]}</svg>,
};
