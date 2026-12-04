import {
  MIN_RAMP_ANGLE,
  RAMP_LENGTH,
  rampAcceleration,
  rampDuration,
  rampFitsByAngle,
  rampTimeText,
  type RampMeasurement,
} from "./galileo-model";

type Props = { sample: RampMeasurement; measurements: RampMeasurement[] };
const MAX_TIME_SQUARED = Math.ceil(rampDuration(MIN_RAMP_ANGLE) ** 2 / 2) * 2;

function RampView({ sample }: Pick<Props, "sample">) {
  const angle = (sample.angle * Math.PI) / 180;
  const end = { x: 65 + 440 * Math.cos(angle), y: 65 + 440 * Math.sin(angle) };
  const position = sample.distance / RAMP_LENGTH;
  const ball = {
    x: 65 + (end.x - 65) * position + 10 * Math.sin(angle),
    y: 65 + (end.y - 65) * position - 10 * Math.cos(angle),
  };
  return (
    <svg
      viewBox="0 0 600 340"
      role="img"
      aria-label="实心球在四米斜面上从静止纯滚动的示意图"
      className="w-full rounded-xl bg-[#080c18]"
    >
      <path
        d={`M65 65 L${end.x} ${end.y} L${end.x} 310 L65 310 Z`}
        fill="#223348"
        fillOpacity="0.45"
        stroke="#a8adbd"
        strokeWidth="2"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <g
          key={i}
          transform={`translate(${65 + ((end.x - 65) * i) / 4} ${65 + ((end.y - 65) * i) / 4})`}
        >
          <path d="M0 5 v10" stroke="#6ad0ff" />
          <text y="30" textAnchor="middle" fontSize="13" fill="#b2c9dd">
            {i} m
          </text>
        </g>
      ))}
      <circle cx={ball.x} cy={ball.y} r="10" fill="#ffb45a" stroke="#ffe0b5" strokeWidth="2" />
      <text x="35" y="30" fontSize="16" fill="#b2c9dd">
        θ = {sample.angle}° · a = {rampAcceleration(sample.angle).toFixed(3)} m/s²
      </text>
      <text x="565" y="30" textAnchor="end" fontSize="16" fill="#6ad0ff">
        t = {rampTimeText(sample.time)} s
      </text>
    </svg>
  );
}

function RampChart({ sample, measurements }: Props) {
  const x = (timeSquared: number) => 52 + (375 * timeSquared) / MAX_TIME_SQUARED;
  const y = (distance: number) => 174 - (145 * distance) / RAMP_LENGTH;
  const otherFits = rampFitsByAngle(measurements).filter(({ angle }) => angle !== sample.angle);
  return (
    <figure>
      <svg
        viewBox="0 0 445 225"
        role="img"
        aria-label={`距离对时间平方图，当前坡度 ${sample.angle} 度，横轴所有角度共用`}
        className="w-full rounded-xl bg-[#080c18]"
      >
        <g fill="#b2c9dd" fontSize="13">
          {Array.from({ length: MAX_TIME_SQUARED / 2 + 1 }, (_, index) => index * 2).map((tick) => (
            <g key={tick}>
              <path d={`M${x(tick)} 29 V174`} stroke="#263548" />
              <text x={x(tick)} y="193" textAnchor="middle">
                {tick}
              </text>
            </g>
          ))}
          {[0, 1, 2, 3, 4].map((tick) => (
            <g key={tick}>
              <path d={`M52 ${y(tick)} H427`} stroke="#263548" />
              <text x="43" y={y(tick) + 4} textAnchor="end">
                {tick}
              </text>
            </g>
          ))}
          <text x="240" y="215" textAnchor="middle">
            时间平方 t² (s²)
          </text>
          <text x="15" y="100" transform="rotate(-90 15 100)" textAnchor="middle">
            距离 s (m)
          </text>
        </g>
        <path d="M52 21 V174 H431" stroke="#a8adbd" fill="none" />
        {otherFits.map(({ angle, slope }) => {
          if (slope === null) return null;
          const end = Math.min(RAMP_LENGTH / slope, MAX_TIME_SQUARED);
          return (
            <path
              key={angle}
              d={`M52 174 L${x(end)} ${y(slope * end)}`}
              stroke="#8ca4bd"
              strokeWidth="1.5"
            />
          );
        })}
        <path
          d={`M52 174 L${x(rampDuration(sample.angle) ** 2)} ${y(RAMP_LENGTH)}`}
          stroke="#ffb45a"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        {measurements.map(({ angle, time, distance }) => (
          <circle
            key={`${angle}-${time}`}
            cx={x(time ** 2)}
            cy={y(distance)}
            r="4"
            fill={angle === sample.angle ? "#6ad0ff" : "#080c18"}
            stroke={angle === sample.angle ? "#6ad0ff" : "#b2c9dd"}
          />
        ))}
      </svg>
      <figcaption className="text-fg-muted mt-1 text-xs leading-relaxed">
        虚线是当前坡度的理论值，实心点是该坡度的记录。其他坡度用空心点和拟合实线表示。
      </figcaption>
    </figure>
  );
}

export function GalileoDiagram(props: Props) {
  return (
    <div className="grid gap-3">
      <RampView sample={props.sample} />
      <RampChart {...props} />
    </div>
  );
}
