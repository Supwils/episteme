import { DOWN, Details, PARTS, UP } from "./engineering-details";
import type { LandingForm } from "./types";

/**
 * A six-panel Pratt truss, panel length and height both d, hinged at every
 * joint, with a load P on each inner bottom joint. The forces below are in
 * multiples of P, positive for tension; solving all twelve joints gives them,
 * and the truss is symmetric, so only the left half is listed.
 */
type Joint = "L0" | "L1" | "L2" | "L3" | "U1" | "U2" | "U3";
const D = 130;
const JOINT: Record<Joint, [number, number]> = {
  L0: [134, 190],
  L1: [134 + D, 190],
  L2: [134 + 2 * D, 190],
  L3: [134 + 3 * D, 190],
  U1: [134 + D, 190 - D],
  U2: [134 + 2 * D, 190 - D],
  U3: [134 + 3 * D, 190 - D],
};
/** From, to, force, then where the number sits. */
const MEMBERS: [Joint, Joint, number, number, number][] = [
  ["L0", "L1", 2.5, 199, 215],
  ["L1", "L2", 2.5, 329, 215],
  ["L2", "L3", 4, 459, 217],
  ["U1", "U2", -4, 329, 46],
  ["U2", "U3", -4.5, 459, 46],
  ["L0", "U1", -3.54, 166, 112],
  ["U1", "L2", 2.12, 358, 114],
  ["U2", "L3", 0.71, 494, 118],
  ["U1", "L1", 1, 287, 144],
  ["U2", "L2", -0.5, 422, 150],
  ["U3", "L3", 0, 534, 152],
];
const RIGHT = 134 + 6 * D;
const mirror = (x: number) => 134 + RIGHT - x;

function Member({
  from,
  to,
  force,
}: {
  from: [number, number];
  to: [number, number];
  force: number;
}) {
  const d = `M${from}L${to}`;
  if (force === 0) return <path className="eng-idle" d={d} />;
  if (force > 0) return <path className="eng-pull" d={d} strokeWidth={1.5 + 2.4 * force} />;
  const width = 4 + 2.4 * -force;
  return (
    <>
      <path className="eng-push" d={d} strokeWidth={width} />
      <path className="eng-push-core" d={d} strokeWidth={width - 3} />
    </>
  );
}

function Truss() {
  const joints = Object.values(JOINT);
  const labels: [number, number, string][] = [
    [mirror(329), 46, "受压"],
    [mirror(199), 215, "受拉"],
    [mirror(158), 112, "受压"],
    [mirror(358), 122, "受拉"],
  ];
  return (
    <svg
      viewBox="0 0 1048 322"
      role="img"
      aria-label="六节间普拉特桁架的受力图。五个下弦结点各受向下的力 P，两端支座各向上托住 2.5P。上弦和两端斜杆受压，最大 4.5P；下弦和其余斜杆受拉，最大 4P；正中竖杆受力为零。"
    >
      {MEMBERS.map(([a, b, force]) => {
        const [from, to] = [JOINT[a], JOINT[b]];
        return (
          <g key={a + b}>
            <Member from={from} to={to} force={force} />
            {force === 0 ? null : (
              <Member from={[mirror(from[0]), from[1]]} to={[mirror(to[0]), to[1]]} force={force} />
            )}
          </g>
        );
      })}
      <g className="eng-line">
        {joints.map(([x, y]) => (
          <g key={`${x},${y}`}>
            <circle className="eng-pin" cx={x} cy={y} r="6" />
            {x === mirror(x) ? null : <circle className="eng-pin" cx={mirror(x)} cy={y} r="6" />}
          </g>
        ))}
        {/* Pinned on the left, on rollers on the right, so the truss can lengthen. */}
        <path d={`M134 197l-13 19h26zM${RIGHT} 197l-13 13h26z`} />
        <circle cx={RIGHT - 7} cy="213" r="3" />
        <circle cx={RIGHT + 7} cy="213" r="3" />
        {[134, RIGHT].map((x) => (
          <path
            key={x}
            d={`M${x - 24} 216.5h48m-6 0l-7 7m-5 -7l-7 7m-5 -7l-7 7m-5 -7l-7 7M${x} 268V228`}
          />
        ))}
        {/* Dimension lines: one chain of six panels, and the height. */}
        <path
          d={`M134 290V312M${RIGHT} 290V312M134 304H${RIGHT}M100 190H118M100 60H250M108 60V190${Array.from({ length: 5 }, (_, i) => `M${134 + D * (i + 1)} 290V312`).join("")}`}
        />
        {Array.from({ length: 5 }, (_, i) => (
          <path key={i} d={`M${134 + D * (i + 1)} 198V244`} />
        ))}
      </g>
      <path
        className="eng-solid"
        d={[
          `M108 60${UP}M108 190${DOWN}M134 228${UP}M${RIGHT} 228${UP}`,
          ...Array.from({ length: 5 }, (_, i) => `M${134 + D * (i + 1)} 246${DOWN}`),
          ...Array.from({ length: 6 }, (_, i) => {
            const x = 134 + D * i;
            return `M${x} 304l10 -3.5v7zM${x + D} 304l-10 -3.5v7z`;
          }),
        ].join("")}
      />
      {MEMBERS.map(([a, b, force, x, y]) => (
        <text key={a + b} x={x} y={y}>
          {force === 0 ? "0" : `${force > 0 ? "+" : "−"}${Math.abs(force)}P`}
        </text>
      ))}
      {labels.map(([x, y, text]) => (
        <text key={x} x={x} y={y}>
          {text}
        </text>
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <text key={i} x={199 + D * i} y="298">
          d
        </text>
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <text key={i} x={134 + D * (i + 1)} y="264">
          P
        </text>
      ))}
      <text x="96" y="130">
        d
      </text>
      <text x="104" y="260">
        2.5P
      </text>
      <text x={RIGHT + 30} y="260">
        2.5P
      </text>
    </svg>
  );
}

const TITLE_BLOCK = [
  ["图名", "下承式普拉特桁架"],
  ["内容", "各杆受力，以 P 为单位"],
  ["算法", "结点法，铰接，不计自重"],
  ["比例", "示意"],
];

function Sheet() {
  return (
    <>
      {["top", "bottom", "left", "right"].map((side) => (
        <span key={side} className="eng-zones" data-side={side} aria-hidden="true">
          {(side === "top" || side === "bottom" ? [..."12345678"] : [..."ABCD"]).map((zone) => (
            <span key={zone}>{zone}</span>
          ))}
        </span>
      ))}
      <figure className="eng-truss" tabIndex={0} aria-label="桁架受力图，窄屏可横向滚动">
        <Truss />
      </figure>
      <div className="eng-notes">
        <p>桥面的重量落在下面一排结点上，沿斜杆和竖杆传到两端，两个支座各托住一半。</p>
        <p>
          线越粗，受力越大。空心的杆受压（−），实心的杆受拉（+）。正中的竖杆受力为零，它撑住上弦，防止上弦压弯。
        </p>
      </div>
      <dl className="eng-title">
        {TITLE_BLOCK.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export const engineeringForm: LandingForm = {
  hero: <Sheet />,
  spine: <Details />,
  sectionMark: (section) => {
    const part = section.href.split("/").at(-1) ?? "";
    return (
      <svg viewBox="0 0 64 48" width="64" height="48">
        <path d={PARTS[part]} />
        {part === "machines" ? <circle cx="32" cy="24" r="16.5" strokeDasharray="6 2 1 2" /> : null}
      </svg>
    );
  },
};
