import type { ReactNode } from "react";
import type { LandingForm } from "./types";

/**
 * 物理学把运动画成线：首屏是牛顿的山顶大炮，学习主线是同一件事在五套理论里的画法，
 * 板块标记也都是某种轨迹。轨道按开普勒椭圆算出，焦点在地心。
 */

const HERO_LABEL =
  "从高山顶水平抛出物体的六条路线，忽略空气。前三次速度较慢，路线弯回地面；约每秒 7.9 千米时绕地球转圈；再快就成为椭圆；约每秒 11.2 千米时不再回来。各处箭头都指向地心。";

/** Points on the circular orbit (radius 174) where gravity is drawn, in degrees from the summit. */
const GRAVITY_AT = [180, 225, 270];

/** The arrowhead every force line refers to; a page that draws one needs it once. */
export function ArrowTip() {
  return (
    <marker
      id="ph-tip"
      viewBox="0 0 8 8"
      refX="7"
      refY="4"
      markerWidth="7"
      markerHeight="7"
      orient="auto"
    >
      <path d="M0 .5L8 4 0 7.5Z" className="ph-ink" />
    </marker>
  );
}

/** A marker lands only on a path's last point, so every arrow is a path of its own. */
function Arrows({ d }: { d: string[] }) {
  return d.map((path) => (
    <path key={path} d={path} className="ph-force" markerEnd="url(#ph-tip)" />
  ));
}

function NewtonsMountain() {
  return (
    <figure className="ph-hero">
      <svg viewBox="-236 -196 500 446" role="img" aria-label={HERO_LABEL}>
        <defs>
          <ArrowTip />
        </defs>
        <circle r="132" className="ph-earth" />
        <path d="M-26-130L-5-174H5L26-130" className="ph-earth" />
        <circle r="2.5" className="ph-ink" />
        <text y="22" textAnchor="middle">
          地心
        </text>
        <g className="ph-track">
          <path d="M0-174A72.6 102.1 0 0 1 66.0 -114.3" />
          <path d="M0-174A120.0 128.4 0 0 1 119.6 -55.8" />
          <path d="M0-174A145.8 148.1 0 0 1 114.3 66.0" />
          <circle r="174" className="ph-orbit" />
          <ellipse cy="29.5" rx="201.3" ry="203.5" />
          <path d="M0-174C8.7-173.4 34.3-172.8 52-170.1 69.7-167.4 87.4-163.7 106.4-157.7 125.4-151.8 144.6-144.9 166-134.4 187.4-123.9 223.3-101.4 234.7-94.8" />
        </g>
        {GRAVITY_AT.map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <circle cy="-174" r="6" className="ph-body" />
            <path d="M0-166V-124" className="ph-force" markerEnd="url(#ph-tip)" />
          </g>
        ))}
        <g transform="rotate(312)">
          <circle cy="-146" r="5" className="ph-body" />
          <path d="M0-140V-104" className="ph-force" markerEnd="url(#ph-tip)" />
        </g>
        <g>
          <text x="-62" y="-46">
            苹果
          </text>
          <text x="66" y="-76" textAnchor="middle">
            落回地面
          </text>
          <text x="262" y="-146" textAnchor="end">
            一去不回
          </text>
          <text x="104" y="112" textAnchor="middle">
            转圈
          </text>
          <text x="0" y="212" textAnchor="middle">
            椭圆轨道
          </text>
        </g>
      </svg>
      <figcaption>
        <strong>牛顿设想的山顶大炮（山高放大）</strong>
        平着打出去，慢的落回地面；快到每秒约 7.9 千米，就一直绕着地球落。苹果第一秒落下约 4.9
        米，月球离地心约远 60 倍，一秒只朝地球落约 1.4 毫米，约为苹果的 1/3600。
      </figcaption>
    </figure>
  );
}

type Track = { name: string; note: string; art: ReactNode };

const FALL = [12, 20, 44, 84, 140];
const TICKS = Array.from(
  { length: 17 },
  (_, index) => `M62 ${12 + index * 8}h${index % 5 ? 5 : 9}`
);

const TRACKS: Track[] = [
  {
    name: "自由下落",
    note: "每隔相等时间记一次位置，间距是 1、3、5、7。",
    art: (
      <>
        <path d={`M62 12V140${TICKS.join("")}`} className="ph-thin" />
        <path d={FALL.map((y) => `M76 ${y}H112`).join("")} className="ph-dash" />
        {FALL.map((y) => (
          <circle key={y} cx="120" cy={y} r="5" className="ph-body" />
        ))}
        {[1, 3, 5, 7].map((gap, index) => (
          <text key={gap} x="138" y={[21, 37, 69, 117][index]}>
            {gap}
          </text>
        ))}
      </>
    ),
  },
  {
    name: "行星轨道",
    note: "太阳在焦点上，相等时间扫过相等面积。",
    art: (
      <g transform="translate(100 76) scale(1.4)">
        <path
          d="M26 0L41.3 27.4A52 45 0 0 0 41.3-27.4ZM26 0L-50.6-10.4A52 45 0 0 0-50.6 10.4Z"
          className="ph-area"
        />
        <ellipse rx="52" ry="45" className="ph-line" />
        <circle cx="26" r="5" className="ph-ink" />
        <circle cx="-50.6" cy="10.4" r="3.5" className="ph-body" />
      </g>
    ),
  },
  {
    name: "时空图",
    note: "竖轴是时间，斜线是光。物体的路线总在光的两条线之间。",
    art: (
      <>
        <path d="M100 78L38 16H162ZM100 78L38 140H162Z" className="ph-area" />
        <path d="M38 16L162 140M162 16L38 140" className="ph-line" />
        <Arrows d={["M100 146V8", "M30 78H170"]} />
        <path d="M80 142C92 116 96 98 100 78S122 44 122 12" className="ph-world" />
        <text x="92" y="12" textAnchor="end">
          时间
        </text>
        <text x="182" y="98" textAnchor="middle">
          空间
        </text>
      </>
    ),
  },
  {
    name: "费曼图",
    note: "两个电子靠近，交换一个光子后分开。",
    art: (
      <>
        <path d="M38 142L72 78 38 14M162 142L128 78 162 14" className="ph-line" />
        <Arrows d={["M38 142L57 106", "M72 78L52 40", "M162 142L143 106", "M128 78L148 40"]} />
        <path d="M72 78q3.5-10 7 0t7 0 7 0 7 0 7 0 7 0 7 0 7 0" className="ph-world" />
        <circle cx="72" cy="78" r="3" className="ph-ink" />
        <circle cx="128" cy="78" r="3" className="ph-ink" />
        <text x="22" y="132" textAnchor="middle">
          e⁻
        </text>
        <text x="178" y="132" textAnchor="middle">
          e⁻
        </text>
        <text x="100" y="62" textAnchor="middle">
          γ
        </text>
      </>
    ),
  },
  {
    name: "弦的世界面",
    note: "假如粒子是一小圈弦，它走过的就是一张面。",
    art: (
      <>
        <path
          d="M84 136C84 98 40 80 40 20A16 5 0 0 0 72 20C72 68 128 68 128 20A16 5 0 0 0 160 20C160 80 116 98 116 136A16 5 0 0 1 84 136Z"
          className="ph-area"
        />
        <path
          d="M84 136C84 98 40 80 40 20M72 20C72 68 128 68 128 20M160 20C160 80 116 98 116 136"
          className="ph-line"
        />
        <g className="ph-world">
          <ellipse cx="56" cy="20" rx="16" ry="5" />
          <ellipse cx="144" cy="20" rx="16" ry="5" />
          <ellipse cx="100" cy="136" rx="16" ry="5" />
        </g>
      </>
    ),
  },
];

function FiveTracks() {
  return (
    <div className="ph-tracks">
      {TRACKS.map((track) => (
        <figure key={track.name}>
          <svg viewBox="0 0 200 152" aria-hidden="true">
            {track.art}
          </svg>
          <figcaption>
            <strong>{track.name}</strong>
            {track.note}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** α particles scattered by a nucleus: hyperbolas for four aiming distances, mirrored. */
const SCATTER =
  "M-62-3C-54.3-3.1-24.7-3-15.7-3.4-6.7-3.7-8.9-3.5-7.9-5.1-6.9-6.7-7.1-6.8-9.5-13-11.8-19.1-19.9-37.2-22-42M-62-9C-55.2-9.1-30.6-9-21.3-9.5-12-10-10.6-10-6.2-12.2-1.9-14.4.6-17.9 4.9-22.8 9.1-27.8 17-38.8 19.4-42M-62-17C-56.8-17.1-40.1-16.8-30.7-17.3-21.2-17.8-13.4-17.9-5.3-20 2.9-22.2 10.7-26.5 18.2-30.2 25.7-33.8 36.1-40 39.7-42";

const MARKS: Record<string, ReactNode> = {
  experiments: (
    <>
      <path d={SCATTER} className="ph-line" />
      <path d={SCATTER} className="ph-line" transform="scale(1 -1)" />
      <circle r="3.5" className="ph-ink" />
    </>
  ),
  dialogues: (
    <>
      <ellipse cx="-19" rx="38" ry="33" className="ph-line" />
      <ellipse cx="19" rx="38" ry="33" className="ph-world" />
      <circle cx="-57" r="5" className="ph-body" />
      <circle cx="57" r="5" className="ph-body" />
      <Arrows d={["M-50 0H-24", "M50 0H24"]} />
      <path d="M-4 0H4M0-4V4" className="ph-thin" />
    </>
  ),
  "knowledge-base": (
    <>
      <path d="M-60 32H60" className="ph-thin" />
      <path d="M-52 32Q0-96 52 32" className="ph-line" />
      <circle cx="-26" cy="-16" r="5" className="ph-body" />
      <Arrows d={["M-26-16H4", "M-26-16V-39"]} />
      <path d="M-26-16V14" className="ph-dash" />
    </>
  ),
  physics: (
    <>
      <path d="M-60 0H60" className="ph-force" markerEnd="url(#ph-tip)" />
      <path
        d="M-38 0C-37.8 2.8-36.8 13-37.1 17-37.3 21-38.7 24-39.5 24-40.3 24-41.7 21-41.9 17-42.2 13-42.1 5.7-41 0-39.9-5.7-37.8-13-35.4-17-33-21-29.5-24-26.5-24-23.5-24-20-21-17.6-17-15.2-13-13.1-5.7-12-0-10.9 5.7-10.8 13-11.1 17-11.3 21-12.7 24-13.5 24-14.3 24-15.7 21-15.9 17-16.2 13-16.1 5.7-15 0-13.9-5.7-11.8-13-9.4-17-7-21-3.5-24-0.5-24 2.5-24 6-21 8.4-17 10.8-13 12.9-5.7 14-0 15.1 5.7 15.2 13 14.9 17 14.7 21 13.3 24 12.5 24 11.7 24 10.3 21 10.1 17 9.8 13 9.9 5.7 11 0 12.1-5.7 14.2-13 16.6-17 19-21 22.5-24 25.5-24 28.5-24 32-21 34.4-17 36.8-13 38.9-5.7 40-0 41.1 5.7 41.2 13 40.9 17 40.7 21 38.9 22.8 38.5 24"
        className="ph-line"
      />
    </>
  ),
  universe: (
    <>
      <g className="ph-line">
        <ellipse rx="16" ry="9" />
        <ellipse rx="34" ry="20" />
        <ellipse rx="58" ry="35" />
      </g>
      <circle r="4" className="ph-ink" />
      <circle cx="16" r="3" className="ph-body" />
      <circle cx="-24" cy="-14.1" r="4" className="ph-body" />
      <circle cx="29" cy="30.3" r="5" className="ph-body" />
    </>
  ),
};

export const universePhysicsForm: LandingForm = {
  hero: <NewtonsMountain />,
  spine: <FiveTracks />,
  sectionMark: (section) => (
    <svg viewBox="-66 -44 132 88">{MARKS[section.href.split("/").pop() ?? ""]}</svg>
  ),
};
