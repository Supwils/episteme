import type { ReactNode } from "react";
import type { LandingForm } from "./types";

/**
 * 地球科学靠记录读出看不见的地方：首屏是地震波穿过地球的射线图，学习主线是一张三段式
 * 地震图，板块标记是带岩性花纹的地质剖面。
 */

// 射线由 PREM 地球模型（Dziewonski & Anderson 1981）逐层积分得到，震源在左端，地球半径 300。
const P_MANTLE =
  "M-300-0C-297-3-285-13-279-19-274-25-270-30-267-36-263-41-262-47-259-52-257-58-256-64-254-69-253-75-251-81-250-87-249-93-248-98-248-105-248-111-248-118-250-126-252-134-257-148-258-152M-300-0C-293-6-268-24-257-34-246-44-241-52-234-60-228-69-222-77-216-86-211-94-206-103-201-112-196-121-191-130-187-139-182-149-178-158-174-168-171-178-166-186-163-201-161-216-159-246-158-255M-300-0C-289-7-249-29-232-41-215-53-208-61-197-71-187-81-177-90-169-99-160-108-154-115-147-123-140-131-135-139-127-148-120-158-112-169-105-181-97-194-90-202-82-221-73-240-58-283-53-295M-300-0C-285-7-233-32-211-45-189-58-179-66-167-76-154-85-146-93-136-101-126-109-118-116-109-124-100-132-92-139-83-148-73-156-65-164-54-175-43-186-33-195-18-215-2-235 29-284 38-298";
const P_CORE =
  "M-300-0C-283-7-221-31-196-42-171-53-164-62-148-67-131-72-112-71-99-73-86-75-77-78-69-79-61-81-58-82-51-84-44-86-36-88-28-91-21-93-12-96-6-98 1-100 4-102 12-105 19-108 28-111 40-117 52-122 67-134 83-139 100-144 110-141 137-146 165-151 228-167 247-171M-300-0C-267-4-140-19-99-23-59-28-67-26-56-28-46-29-42-30-37-31-32-31-28-32-25-33-22-33-20-34-17-34-14-35-10-35-7-36-3-37 0-38 4-38 7-39 8-39 11-40 14-40 18-41 23-42 28-43 32-44 42-47 52-49 44-47 83-58 123-69 246-103 279-111";
const S_MANTLE =
  "M-300-0C-295-4-276-18-269-26-261-34-259-41-254-49-250-57-246-65-242-73-238-81-235-88-232-96-229-103-226-110-223-119-220-127-217-136-215-144-213-153-210-159-209-170-209-182-212-204-213-211M-300-0C-292-6-263-25-250-37-237-49-229-60-220-70-212-79-208-85-201-94-194-103-187-113-180-123-173-133-167-144-161-153-155-162-151-169-145-180-140-191-132-203-126-219-120-236-112-269-110-279M-300-0C-287-7-243-32-224-44-205-57-196-65-184-75-172-85-161-94-152-103-142-112-135-119-127-127-119-135-112-142-103-151-95-161-85-172-75-184-65-196-57-204-45-224-32-243-8-287-1-300";

/** A point on the surface, by angular distance from the earthquake. */
function surface(degrees: number, radius = 300) {
  const angle = (degrees * Math.PI) / 180;
  return `${(-radius * Math.cos(angle)).toFixed(1)} ${(-radius * Math.sin(angle)).toFixed(1)}`;
}

const STATIONS = [30.5, 44.7, 58.3, 68.6, 79.8, 90, 97.3, 145.3, 158.2];

function WavePaths() {
  return (
    <figure className="es-hero">
      <svg
        viewBox="-335 -345 670 378"
        role="img"
        aria-label="半个地球的剖面，震源在左端。P 波和 S 波的射线在地幔里向上弯，约 103° 以内两种波都能到达地面。S 波进不了液态外核；P 波进入外核后折弯，从约 143° 以外才重新出现，中间是影区。"
      >
        <path d="M-300 0A300 300 0 0 1 300 0Z" className="es-mantle" />
        <path d="M-163.9 0A163.9 163.9 0 0 1 163.9 0Z" className="es-outer" />
        <path d="M-57.5 0A57.5 57.5 0 0 1 57.5 0Z" className="es-inner" />
        <path
          d={`M${surface(103)}A300 300 0 0 1 ${surface(143)}L${surface(143, 309)}A309 309 0 0 0 ${surface(103, 309)}Z`}
          className="es-shadow"
        />
        <path d={P_MANTLE + P_CORE + "M-300 0H300"} className="es-p" />
        <path d={S_MANTLE} className="es-s" />
        {STATIONS.map((degrees) => (
          <path
            key={degrees}
            d="M-7-14H7L0-2Z"
            transform={`translate(${surface(degrees)}) rotate(${degrees - 90})`}
            className="es-ink"
          />
        ))}
        <path d="M-300-12l3 8 8-3-5 7 5 7-8-3-3 8-3-8-8 3 5-7-5-7 8 3Z" className="es-quake" />
        <text x="-300" y="28">
          震源
        </text>
        <text x="-220" y="28">
          地幔
        </text>
        <text x="-110" y="28" textAnchor="middle">
          外核
        </text>
        <text y="28" textAnchor="middle">
          内核
        </text>
        <text x="78" y="-318">
          103°
        </text>
        <text x="172" y="-268">
          影区
        </text>
        <text x="262" y="-192">
          143°
        </text>
      </svg>
      <figcaption>
        <strong>一次地震，照见地球内部</strong>
        <span className="es-key">
          <svg viewBox="0 0 36 8" aria-hidden="true">
            <path d="M0 4H36" className="es-p" />
          </svg>
          P 波
          <svg viewBox="0 0 36 8" aria-hidden="true">
            <path d="M0 4H36" className="es-s" />
          </svg>
          S 波
        </span>
        S 波穿不过液态的外核，P 波到那里会折弯。各地台站收到什么、收不到什么，就画出了地核的边界。
      </figcaption>
    </figure>
  );
}

/** Trace heights at equal steps over 45 minutes; the shape is drawn, the three arrival times are PREM. */
const TRACE =
  "60,61,60,60,59,61,59,61,59,61,59,61,59,61,60,60,59,61,60,60,59,60,59,60,59,61,60,60,59,60,59,60,60,61,60,61,59,60,60,60,60,61,60,60,60,61,59,61,59,60,59,61,59,61,60,61,60,61,60,61,59,61,60,61,60,61,60,60,60,61,59,60,59,61,60,60,59,61,59,60,59,60,59,61,59,60,59,61,60,61,60,61,59,60,60,61,56,69,54,69,53,68,54,67,54,66,55,66,54,67,54,64,54,64,56,65,56,63,57,64,56,64,56,63,57,63,56,63,58,62,58,63,57,63,57,62,58,62,58,62,58,62,58,62,58,62,58,61,58,62,59,61,58,61,59,62,59,61,58,61,59,61,59,61,59,61,59,61,59,61,59,61,59,61,59,63,48,77,45,71,46,73,44,70,50,71,50,69,47,71,49,69,51,70,53,70,52,68,55,66,54,67,53,68,54,67,56,67,54,66,54,64,55,64,54,63,55,63,57,65,56,63,57,63,57,63,57,62,57,62,57,63,58,62,57,63,57,62,58,60,53,52,49,55,58,70,75,82,73,70,55,48,36,39,44,60,71,83,83,78,62,51,36,38,42,60,73,85,82,73,55,43,37,43,56,71,80,80,67,54,42,41,49,66,77,79,68,56,43,45,52,67,75,74,64,53,44,50,59,71,74,68,55,47,47,59,68,73,65,55,48,52,61,70,69,62,52,52,57,67,68,65,55,51,54,64,67,65,56,52,55,64,67,64,55,54,57,65,66,62,54,55,60,66,64,58,54,58,63,66,59,56,56,63,64,62,56,57,60,65,61,58,56,62,64,62,56,58,61,64,60,57,57,63,62,60,56,60,62,62,58,58,60,63,59,58,58,63,61,59,58,62,62,60,58,60,62,61,58,60,61,62,58,59,61,62,58,60,61,62,58,59,60,62,59,60,60,62,58,60,60,61,58,60,61,61,58,60,60,61";
/** Drawn one unit per sample, so 45 minutes span 430 units and the empty stretch after them 95. */
const PER_MINUTE = 430 / 45;
const RECORD_WIDTH = 525;
const TRACE_PATH = TRACE.split(",")
  .map(Number)
  .reduce((path, y, index, all) => `${path}l1 ${y - (all[index - 1] ?? 60)}`, "M0 60");

const ARRIVALS = [
  { name: "P 波", note: "约 10 分钟", minute: 10 },
  { name: "S 波", note: "约 18 分钟", minute: 18.3 },
  { name: "面波", note: "约 25 分钟起", minute: 25 },
];

function Seismogram() {
  return (
    <figure className="es-record">
      <div className="es-drum">
        {ARRIVALS.map(({ name, note, minute }) => (
          <p key={name} style={{ left: `${((minute * PER_MINUTE) / RECORD_WIDTH) * 100}%` }}>
            <strong>{name}</strong>
            {note}
          </p>
        ))}
        <p className="es-next">下一次？</p>
        <svg viewBox={`0 0 ${RECORD_WIDTH} 120`} preserveAspectRatio="none" aria-hidden="true">
          <path
            d={ARRIVALS.map(({ minute }) => `M${(minute * PER_MINUTE).toFixed(1)} 0V120`).join("")}
            className="es-tick"
          />
          <path d={TRACE_PATH} className="es-p" />
          <path d="M430 60H525" className="es-s" />
        </svg>
      </div>
      <figcaption>
        示意地震图。台站离震中约 6700 千米，从地震发生的一刻记起：P 波先到，S
        波随后，面波最慢，晃动最大。
      </figcaption>
    </figure>
  );
}

/** Standard lithologic patterns: bricks for limestone, dots for sandstone, dashes for shale, crosses for granite. */
export function Patterns() {
  return (
    <svg width="0" height="0" className="es-defs" aria-hidden="true">
      <defs>
        <pattern id="es-lime" width="20" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 0H20M0 6H20M5 0V6M15 6V12" />
        </pattern>
        <pattern id="es-sand" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M1 2h1M5 6h1" />
        </pattern>
        <pattern id="es-shale" width="16" height="8" patternUnits="userSpaceOnUse">
          <path d="M1 2H9M9 6H15" />
        </pattern>
        <pattern id="es-granite" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M1 4H7M4 1V7M8 11H14M11 8V14" />
        </pattern>
      </defs>
    </svg>
  );
}

const MARKS: Record<string, ReactNode> = {
  // 赫顿的角度不整合：下层岩石先倾斜、被削平，上层再水平铺上去
  pioneers: (
    <>
      <path d="M0 50L10 48 60 52 110 47 160 51 200 48V100H0Z" className="es-rock" />
      <path
        d="M-10 100L22 48M20 100L52 51M50 100L82 50M80 100L112 47M110 100L142 50M140 100L172 50M170 100L200 52"
        className="es-bed"
      />
      <path
        d="M50 100L82 50 112 47 80 100ZM140 100L172 50 200 48V52L170 100Z"
        fill="url(#es-shale)"
      />
      <path
        d="M0 26H200V48L160 51 110 47 60 52 10 48 0 50Z"
        fill="url(#es-sand)"
        className="es-bed"
      />
    </>
  ),
  // 俯冲带：大洋板块插到大陆下面，地震沿板块上缘越来越深
  concepts: (
    <>
      <path
        d="M0 34H70C100 36 130 62 158 100H124C104 72 86 54 66 50H0Z"
        className="es-rock es-bed"
      />
      <path
        d="M76 35L92 22 200 18V60H124C110 48 96 38 76 35Z"
        fill="url(#es-granite)"
        className="es-bed"
      />
      <path d="M0 24H86" className="es-s" />
      <path d="M16 42H46m-7-5l7 5-7 5" className="es-bed" />
      <path d="M92 43h.1M104 52h.1M116 62h.1M127 73h.1M138 85h.1" className="es-focus" />
    </>
  ),
  // 火山：岩浆房、通道和一层层堆起来的锥体
  processes: (
    <>
      <path d="M0 62H200V100H0Z" fill="url(#es-granite)" className="es-bed" />
      <path d="M24 62L92 14H108L176 62Z" className="es-rock es-bed" />
      <path d="M50 62L94 24M150 62L106 24M74 62L96 36M126 62L104 36" className="es-bed" />
      <path d="M97 14V74C76 76 66 84 70 92H130C134 84 124 76 103 74V14Z" className="es-solid" />
    </>
  ),
  // 正断层：同一套地层被错开
  events: (
    <>
      <path d="M0 22H88L122 100H0Z" className="es-rock" />
      <path d="M0 22H88L96 40H0ZM98 44H200V62H106Z" fill="url(#es-sand)" className="es-bed" />
      <path d="M0 40H96L104 58H0ZM106 62H200V80H114Z" fill="url(#es-lime)" className="es-bed" />
      <path d="M0 58H104L112 76H0ZM114 80H200V98H122Z" fill="url(#es-shale)" className="es-bed" />
      <path d="M80 4L122 100" className="es-p" />
      <path d="M78 50L66 23m-2 9l2-9 8 5M124 26L136 53m2-9l-2 9-8-5" className="es-focus-line" />
    </>
  ),
  // 基林曲线的形状：每年起落一次，整体逐年升高
  "climate-risks": (
    <>
      <path d="M14 8V90H192" className="es-bed" />
      <path
        d="M14 82q5-13 9-3t9-2q5-14 9-4t9-2q5-14 9-4t9-3q5-14 9-4t9-3q5-15 9-5t9-4q5-15 9-5t9-4q5-15 9-5t9-5q5-15 9-5t9-5q5-15 9-6t9-5"
        className="es-p"
      />
    </>
  ),
  // 三个台站各画一个圆，交点就是震中
  "event-analyses": (
    <>
      <circle cx="62" cy="38" r="43.6" className="es-bed" />
      <circle cx="146" cy="34" r="46.3" className="es-bed" />
      <circle cx="108" cy="92" r="40.4" className="es-bed" />
      <path d="M55 32H69L62 44ZM139 28H153L146 40ZM101 86H115L108 98Z" className="es-solid" />
      <circle cx="103.3" cy="51.9" r="5" className="es-quake" />
    </>
  ),
  // 水量平衡：降水进来，蒸散和径流出去，余下的留在土里
  "water-balance-lab": (
    <>
      <path d="M60 40H140V92H60Z" className="es-bed" />
      <path d="M60 62H140V92H60Z" className="es-rock es-bed" />
      <path
        d="M84 4V34m-6-8l6 8 6-8M118 34V4m-6 8l6-8 6 8M140 72H182m-8-6l8 6-8 6"
        className="es-p"
      />
    </>
  ),
};

export const earthScienceForm: LandingForm = {
  hero: <WavePaths />,
  spine: (
    <>
      <Seismogram />
      <Patterns />
    </>
  ),
  sectionMark: (section) => (
    <svg viewBox="0 0 200 100">{MARKS[section.href.split("/").pop() ?? ""]}</svg>
  ),
};
