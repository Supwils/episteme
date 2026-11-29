export type SpaceView = "plan" | "section" | "axon";

export const SPACE_VIEWS: readonly { id: SpaceView; name: string; what: string }[] = [
  {
    id: "plan",
    name: "平面",
    what: "两条分界线把厅堂分成三个开间，红点标出正面中央的位置。",
  },
  {
    id: "section",
    name: "剖面",
    what: "沿竖向剖开厅堂，可以看见屋面从两侧向屋脊升高，也能辨认落地开口的位置。",
  },
  {
    id: "axon",
    name: "轴测",
    what: "把底面轮廓和竖向线条放在同一张图上，可以同时辨认厅堂的进深和高度。",
  },
];
