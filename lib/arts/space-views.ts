export type SpaceView = "plan" | "section" | "axon";

export const SPACE_VIEWS = [
  {
    id: "plan",
    name: "平面",
    what: "从上往下看，柱列之间各隔 4 米。正面中央的缺口标出入口，虚线标出剖面取样的位置。",
  },
  {
    id: "section",
    name: "剖面",
    what: "沿当前开间中央剖开，屋面从两侧向屋脊升高。在中间开间，剖切线通过正面的落地开口。",
  },
  {
    id: "axon",
    name: "轴测",
    what: "同时辨认厅堂的进深和高度。半透明的面就是平面图上的剖切线向上扫过的区域。",
  },
] as const satisfies readonly { id: SpaceView; name: string; what: string }[];

export const HALL = {
  depth: 8,
  eaves: 4,
  ridge: 6.8,
  entrance: { left: 5, right: 7, height: 2.6 },
  columns: [0, 4, 8, 12],
} as const;

export const HALL_BAYS = [
  { id: "west", name: "左间", from: HALL.columns[0], to: HALL.columns[1] },
  { id: "center", name: "中间", from: HALL.columns[1], to: HALL.columns[2] },
  { id: "east", name: "右间", from: HALL.columns[2], to: HALL.columns[3] },
] as const;

export type HallBay = (typeof HALL_BAYS)[number];

export function hallSlice(bay: HallBay) {
  const center = (bay.from + bay.to) / 2;
  return {
    center,
    opening: center > HALL.entrance.left && center < HALL.entrance.right ? HALL.entrance.height : 0,
  };
}
