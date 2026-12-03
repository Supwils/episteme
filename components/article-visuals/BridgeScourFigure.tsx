import { VisualFigure, VisualSteps } from "./VisualFigure";
import styles from "./visual-figure.module.css";

function RiverBed({ scoured = false }: { scoured?: boolean }) {
  return (
    <svg className={styles.drawing} viewBox="0 0 320 172" aria-hidden="true">
      <path d="M0 63H320V172H0Z" fill="var(--color-accent-cyan)" fillOpacity=".16" />
      <path
        d={
          scoured
            ? "M0 106H63Q89 106 110 127T166 148Q198 148 220 117Q228 106 259 106H320V172H0Z"
            : "M0 106H320V172H0Z"
        }
        fill="var(--exhibit-accent)"
        fillOpacity=".29"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M156 30H184V143H156Z M138 143H202V156H138Z M114 25H227V36H114Z"
        fill="var(--color-bg-panel)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M26 74H112M104 67L112 74L104 81"
        fill="none"
        stroke="var(--color-accent-cyan)"
        strokeWidth="3"
      />
      {scoured && (
        <path
          d="M136 74V118M130 109L136 118L142 109M104 115Q100 101 116 101Q128 101 126 110M123 105L126 110L131 106"
          fill="none"
          stroke="var(--color-accent-cyan)"
          strokeWidth="3"
        />
      )}
    </svg>
  );
}

export function BridgeScourFigure() {
  return (
    <VisualFigure
      id="read-the-riverbed"
      title="站在桥上，看不见的河床变了什么？"
      instruction="比较同一桥墩的两种河床剖面。图为机制示意，无比例尺。"
      sources={[
        {
          href: "https://www.fhwa.dot.gov/publications/research/infrastructure/hydraulics/12022/003.cfm",
          label: "美国联邦公路管理局 · 初始冲刷示意（图 18）",
        },
      ]}
    >
      <VisualSteps
        group="read-the-riverbed"
        steps={[
          {
            title: "河床还覆盖着基础",
            text: "从水面以上看，桥面和桥墩的位置正常。剖面上还能看到河床覆盖住墩底的基础。",
            media: <RiverBed />,
          },
          {
            title: "水把墩旁泥沙卷走",
            text: "水流撞到桥墩上游面后有一部分向下，墩脚附近形成涡流。泥沙被带走，出现局部深坑。是否影响承载，需要对比实测河床深度与基础埋置。",
            media: <RiverBed scoured />,
          },
        ]}
      />
    </VisualFigure>
  );
}
