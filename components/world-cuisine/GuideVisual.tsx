import { VisualFigure, VisualSteps } from "@/components/article-visuals/VisualFigure";
import styles from "@/components/article-visuals/visual-figure.module.css";
import { AtlasPhoto } from "./AtlasPhoto";
import { VISUAL_GUIDE_ANCHORS } from "@/content/world-cuisine/visual-guides";

const comparisonSizes = "(min-width: 850px) 320px, (min-width: 490px) 46vw, 88vw";
const stepPhotoSizes = "(min-width: 850px) 360px, 88vw";

function SteamPot({ phase }: { phase: "rise" | "drops" | "broth" }) {
  return (
    <svg className={styles.drawing} viewBox="0 0 320 172" aria-hidden="true">
      <path
        d="M97 111H223L213 151Q209 159 198 159H122Q111 159 107 151Z"
        fill="currentColor"
        fillOpacity=".08"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M110 140H210" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="3" />
      <path
        d="M77 52Q108 29 153 29V22H167V29Q212 29 243 52Z"
        fill="var(--exhibit-accent)"
        fillOpacity=".14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M152 70L144 109H108Q93 107 88 90L79 60H242L232 90Q227 107 212 109H176L168 70"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <g fill="none" stroke="var(--color-accent-cyan)" strokeWidth="3" strokeLinecap="round">
        {phase === "rise" && <path d="M160 135V64M154 70L160 64L166 70" />}
        {phase === "drops" && (
          <>
            <path d="M158 66Q150 57 130 60M162 66Q170 57 190 60" strokeDasharray="3 5" />
            <path d="M121 62V83M116 78L121 83L126 78M199 62V83M194 78L199 83L204 78" />
          </>
        )}
        {phase === "broth" && <path d="M98 96H144M176 96H222" strokeWidth="7" />}
      </g>
    </svg>
  );
}

function SteamPotFigure() {
  return (
    <VisualFigure
      id={VISUAL_GUIDE_ANCHORS["jianshui-steam-pot-chicken-and-condensation"]}
      title="沿剖面追踪一滴汤"
      instruction="依次展开三步。剖面为示意，蓝线表示水汽、液滴或汤的位置。"
      sources={[
        {
          href: "https://livechina.cctv.com/2019/07/25/VIDEq07bwhaYTmxtPeTV9UDE190725.shtml",
          label: "央视实拍 · 建水汽锅鸡",
        },
      ]}
    >
      <VisualSteps
        group="see-the-steam"
        steps={[
          {
            title: "水汽从中空柱上升",
            text: "底锅烧水。上层汽锅装鸡肉，陶柱的空心通道让水蒸气进入汽锅。",
            media: <SteamPot phase="rise" />,
          },
          {
            title: "液滴在盖内聚集",
            text: "水蒸气接触温度较低的盖内表面，凝成液滴，沿盖内侧或直接滴向食材。",
            media: <SteamPot phase="drops" />,
          },
          {
            title: "汤留在上层锅里",
            text: "冷凝水落到中空柱周围，和鸡肉受热时析出的汁液相混。这个位置也解释了为什么打开锅盖时，汤在陶柱外侧。",
            media: <SteamPot phase="broth" />,
          },
        ]}
      />
    </VisualFigure>
  );
}

function BreadFigure() {
  return (
    <VisualFigure
      id={VISUAL_GUIDE_ANCHORS["baguette-and-croissant"]}
      title="看气孔的形状，找出它是怎么长的"
      instruction="比较切面里的边界。两图都是用于辨认特征的 AI 生成示意图。"
      sources={[
        {
          href: "https://www.cerealsgrains.org/publications/plexus/cfw/pastissues/2018/mar-apr/Pages/CFW-63-2-0074.aspx",
          label: "Martin Philip · 长棍割口与烤炉膨胀",
        },
        {
          href: "https://www.sciencedirect.com/science/article/pii/S2772502225006754",
          label: "Mutchadej 与 Luangsakul · 可颂工艺实验",
        },
      ]}
    >
      <div className={styles.compare}>
        <div>
          <AtlasPhoto subject="baguette" sizes={comparisonSizes} />
          <strong>长棍 · 连成网的气室</strong>
          <p>
            从掰开的面包心看，孔壁向不同方向延伸。入炉前的割口给膨胀中的面团留出优先张开的地方。
          </p>
        </div>
        <div>
          <AtlasPhoto subject="croissant" sizes={comparisonSizes} />
          <strong>可颂 · 沿折叠方向展开的薄层</strong>
          <p>
            先看弯曲膜壁的方向。入炉之前，反复折叠就已让面团和油脂交替出现，加热让这些层之间的空间张开。
          </p>
        </div>
      </div>
    </VisualFigure>
  );
}

function AttiekeFigure() {
  return (
    <VisualFigure
      id={VISUAL_GUIDE_ANCHORS["ivorian-attieke-from-lagoons"]}
      title="一勺 attiéké，先辨形状再看搭配"
      instruction="展开两种观察角度。配图是 AI 生成示意图。"
      sources={[
        { href: "https://www.fao.org/4/x5415e/x5415e05.htm", label: "粮农组织 · 木薯粒的生产记录" },
        {
          href: "https://publications.cirad.fr/une_notice.php?dk=603470",
          label: "CIRAD · 科特迪瓦生产者调研",
        },
      ]}
    >
      <VisualSteps
        group="read-the-grains"
        steps={[
          {
            title: "从成品辨认小颗粒",
            text: "典型细粒产品的颗粒来自对木薯浆的处理、筛分和成粒。它的外观像粗麦粒，原料是木薯。",
            media: <AtlasPhoto subject="ivoirian-attieke" sizes={stepPhotoSizes} />,
          },
          {
            title: "到了街摊，木薯粒和炸鱼同盘",
            text: "garba 常把炸金枪鱼和木薯粒同盘供应。科特迪瓦作坊调研也记录了较粗、较黏的 garba 用木薯粒，说明形状有地方做法的差别。",
            media: <AtlasPhoto subject="ivoirian-garba" sizes={stepPhotoSizes} />,
          },
        ]}
      />
    </VisualFigure>
  );
}

export function GuideVisual({ slug }: { slug: string }) {
  switch (slug) {
    case "jianshui-steam-pot-chicken-and-condensation":
      return <SteamPotFigure />;
    case "baguette-and-croissant":
      return <BreadFigure />;
    case "ivorian-attieke-from-lagoons":
      return <AttiekeFigure />;
    default:
      return null;
  }
}
