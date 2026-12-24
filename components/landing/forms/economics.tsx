import Link from "next/link";
import type { ReactNode } from "react";
import type { LandingForm } from "./types";

/** Every plate shares one frame: the vertical axis at x=36, the horizontal at y=214. */
function Plate({
  title,
  label,
  x = "数量",
  y = "价格",
  children,
}: {
  title: string;
  label: string;
  x?: string;
  y?: string;
  children: ReactNode;
}) {
  return (
    <figure>
      <figcaption>{title}</figcaption>
      <svg viewBox="8 4 292 232" role="img" aria-label={label}>
        <path className="econ-axis" d="M36 26V214H290" />
        <text x={12} y={18}>
          {y}
        </text>
        <text x={290} y={232} textAnchor="end">
          {x}
        </text>
        {children}
      </svg>
    </figure>
  );
}

function Labels({ items }: { items: [x: number, y: number, text: string][] }) {
  return items.map(([x, y, text]) => (
    <text key={text} x={x} y={y}>
      {text}
    </text>
  ));
}

function Dot({ x, y, open }: { x: number; y: number; open?: boolean }) {
  return <circle className={open ? "econ-open" : "econ-dot"} cx={x} cy={y} r={4.5} />;
}

function HeroPlates() {
  return (
    <div className="econ-plates">
      <Plate
        title="要多一样，就得少另一样"
        label="生产可能性边界：横轴是布，纵轴是粮食，边界向外凸。沿边界从一点移到另一点，布变多，粮食变少。边界以内表示有资源闲置，边界以外目前做不到。"
        x="布"
        y="粮食"
      >
        <path className="econ-line" d="M36 58A210 156 0 0 1 246 214" />
        <path className="econ-guide" d="M36 79H141V214M36 136H218V214" />
        <Dot x={141} y={79} />
        <Dot x={218} y={136} />
        <Dot x={92} y={176} open />
        <Dot x={252} y={112} open />
        <Labels
          items={[
            [150, 72, "生产的边界"],
            [66, 166, "有闲置"],
            [234, 98, "做不到"],
          ]}
        />
      </Plate>
      <Plate
        title="价格停在两条线相交的地方"
        label="供给与需求：需求曲线向右下倾斜，供给曲线向右上倾斜，两线相交处决定均衡价格和均衡数量。"
      >
        <path className="econ-guide" d="M36 118H147V214" />
        <path className="econ-line" d="M50 50L262 198" />
        <path className="econ-ink" d="M50 186L262 38" />
        <Dot x={147} y={118} />
        <Labels
          items={[
            [160, 123, "均衡"],
            [264, 192, "需求"],
            [264, 50, "供给"],
          ]}
        />
      </Plate>
      <Plate
        title="想买的人多了，价和量都上升"
        label="需求增加：需求曲线整体向右移动，供给曲线不变，新的均衡价格和均衡数量都比原来高。"
      >
        <path className="econ-guide" d="M36 133H142V214M36 110H172V214" />
        <path className="econ-line econ-old" d="M60 70L236 205" />
        <path className="econ-line" d="M92 48L276 189" />
        <path className="econ-ink" d="M60 196L264 40" />
        <path className="econ-ink" d="M208 178H248M241 173L248 178L241 183" />
        <Dot x={142} y={133} open />
        <Dot x={172} y={110} />
        <Labels
          items={[
            [176, 206, "原需求"],
            [104, 42, "新需求"],
            [264, 54, "供给"],
          ]}
        />
      </Plate>
      <Plate
        title="买卖双方都得了好处"
        label="剩余：均衡价格以上、需求曲线以下的三角形是消费者剩余；均衡价格以下、供给曲线以上的三角形是生产者剩余。"
      >
        <path className="econ-area" d="M36 40L147 118H36Z" />
        <path className="econ-area econ-area--sell" d="M36 196L147 118H36Z" />
        <path className="econ-line" d="M36 40L262 198" />
        <path className="econ-ink" d="M36 196L262 38" />
        <Dot x={147} y={118} />
        <Labels
          items={[
            [160, 123, "均衡"],
            [41, 108, "消费者剩余"],
            [41, 137, "生产者剩余"],
          ]}
        />
      </Plate>
      <CircularFlow />
    </div>
  );
}

/** Goods and factors run on the outer loop, money the other way on the inner one. */
function CircularFlow() {
  return (
    <figure className="econ-flow">
      <figcaption>钱和东西朝相反的方向流动</figcaption>
      <svg
        viewBox="4 2 592 298"
        role="img"
        aria-label="循环流量图。企业经产品市场把商品和服务卖给家庭，家庭付出货款；家庭经要素市场向企业提供劳动、土地和资本，企业付出工资、租金和利润。"
      >
        <marker id="econ-arrow" viewBox="0 0 8 8" refX={7} refY={4} orient="auto">
          <path d="M0 0L8 4L0 8Z" />
        </marker>

        <path className="econ-ink" d="M552 118V40H377" />
        <path className="econ-ink" d="M225 40H48V116" />
        <path className="econ-ink" d="M48 170V252H223" />
        <path className="econ-ink" d="M375 252H552V172" />
        <path className="econ-line" d="M84 118V68H223" />
        <path className="econ-line" d="M375 68H516V116" />
        <path className="econ-line" d="M516 170V224H377" />
        <path className="econ-line" d="M225 224H84V172" />
        <path
          className="econ-open"
          d="M10 118h110v52h-110zM480 118h110v52h-110zM225 28h150v52h-150zM225 212h150v52h-150z"
        />
        <Labels
          items={[
            [65, 151, "家庭"],
            [535, 151, "企业"],
            [300, 61, "产品市场"],
            [300, 245, "要素市场"],
            [474, 28, "商品和服务"],
            [300, 111, "货款"],
            [300, 198, "工资、租金、利润"],
            [474, 284, "劳动、土地、资本"],
          ]}
        />
      </svg>
    </figure>
  );
}

/** With the primary balance at zero, the ratio grows or shrinks at r minus g. */
function debtPath(gap: number): string {
  return Array.from({ length: 21 }, (_, step) => {
    const ratio = 84 * Math.exp((gap * step) / 20);
    return `${step ? "L" : "M"}${40 + step * 17.5} ${(210 - ratio).toFixed(1)}`;
  }).join("");
}

function DebtPaths() {
  return (
    <figure className="econ-debt">
      <svg
        viewBox="10 0 540 236"
        role="img"
        aria-label="债务占经济的比重随时间变化的三条示意线。利率高于增长时向上弯，两者相等时持平，增长高于利率时逐渐下降。"
      >
        <path className="econ-axis" d="M40 30V210H540" />
        <path className="econ-line" d={debtPath(0.75)} />
        <path className="econ-ink econ-old" d={debtPath(0)} />
        <path className="econ-ink" d={debtPath(-0.75)} />
        <Dot x={40} y={126} />
        <Labels
          items={[
            [12, 20, "债务占经济的比重"],
            [402, 42, "利率高于增长"],
            [402, 133, "两者相等"],
            [402, 178, "增长高于利率"],
          ]}
        />
        <text x="540" y="232" textAnchor="end">
          时间
        </text>
      </svg>
      <figcaption>
        假定利息以外的收支刚好平衡，债务的比重就由利率和经济增长率的差距决定。曲线只表示方向。
        <Link href="/economics/concepts/debt-sustainability-macro-framework" prefetch={false}>
          读《债务可持续性与宏观框架》
        </Link>
      </figcaption>
    </figure>
  );
}

const CROSS = (
  <>
    <path className="econ-ink" d="M14 60L88 10" />
    <path className="econ-line" d="M14 10L88 60" />
  </>
);

/** Small textbook plates, drawn in a 120 by 72 frame whose axes come from the stylesheet. */
const MARKS: Record<string, ReactNode> = {
  /* 马歇尔的剪刀：供给与需求 */
  economists: (
    <>
      {CROSS}
      <Dot x={51} y={35} />
    </>
  ),
  /* 预算线与无差异曲线相切 */
  theories: (
    <>
      <path className="econ-ink" d="M0 12L90 72" />
      <path className="econ-line" d="M18 13.5Q26 43.5 100 59.5" />
      <Dot x={37} y={36.5} />
    </>
  ),
  /* 边际效用递减 */
  concepts: [56, 40, 29, 21, 15].map((height, index) => (
    <rect
      key={height}
      className="econ-area"
      x={8 + index * 20}
      y={72 - height}
      width={15}
      height={height}
    />
  )),
  /* 繁荣、崩跌、缓慢恢复 */
  "case-studies": <path className="econ-line" d="M4 50L30 38L52 14L60 52L74 58L112 40" />,
  /* 政策实施后的走势与没有政策时的走势 */
  "policy-analyses": (
    <>
      <path className="econ-line" d="M4 54L52 42L112 10" />
      <path className="econ-ink econ-old" d="M52 42L112 27" />
      <path className="econ-guide" d="M52 4V72" />
    </>
  ),
  /* 同一条需求线，两种总供给：水平与垂直 */
  schools: (
    <>
      <path className="econ-line" d="M14 8L96 66" />
      <path className="econ-ink" d="M4 37H106M55 4V72" />
    </>
  ),
  /* 价格上限压在均衡价格以下 */
  debates: (
    <>
      {CROSS}
      <path className="econ-axis" d="M2 48H106" />
    </>
  ),
  /* 埃奇沃思盒：两个人的无差异曲线相切 */
  dialogues: (
    <>
      <path className="econ-axis" d="M0 1H118V72" />
      <path className="econ-line" d="M47 15Q51 45 109 57" />
      <path className="econ-ink" d="M9 15Q67 27 71 57" />
      <Dot x={59} y={36} />
    </>
  ),
  /* 单利与复利 */
  "knowledge-base": (
    <>
      <path className="econ-line" d="M0 58Q66 48 108 4" />
      <path className="econ-ink econ-old" d="M0 58L108 42" />
    </>
  ),
  /* 两人各有两种选择的收益表 */
  simulations: <path className="econ-ink" d="M12 6H108V66H12ZM60 6V66M12 36H108" />,
};

export const economicsForm: LandingForm = {
  hero: <HeroPlates />,
  spine: <DebtPaths />,
  sectionMark: ({ href }) => {
    const mark = MARKS[href.split("/").at(-1) ?? ""];
    return mark ? <svg viewBox="0 0 120 72">{mark}</svg> : null;
  },
};
