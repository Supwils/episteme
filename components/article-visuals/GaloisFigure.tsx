import dynamic from "next/dynamic";
import { VisualFigure } from "./VisualFigure";

const GaloisControls = dynamic(() => import("./GaloisControls"));

export function GaloisFigure() {
  return (
    <VisualFigure
      id="try-two-signs"
      title="翻转两种平方根，什么会留在原位？"
      instruction="两枚按钮可以单独或一起按下。√6 是 √2 与 √3 的乘积。"
      sources={[
        {
          href: "https://kconrad.math.uconn.edu/math5211s13/handouts/galoiscorrgrad.pdf",
          label: "Keith Conrad · 伽罗瓦对应，例 1.3",
        },
      ]}
    >
      <GaloisControls />
    </VisualFigure>
  );
}
