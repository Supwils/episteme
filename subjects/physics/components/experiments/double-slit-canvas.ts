import { fringeVisibility, screenDensity } from "./double-slit-model";

type Layout = ReturnType<typeof layoutFor>;
export type SlitHit = { position: number; spread: number };

function layoutFor(w: number, h: number) {
  return {
    sourceX: w * 0.08,
    barrierX: w * 0.33,
    screenX: w * 0.64,
    centerY: h * 0.5,
    slitTop: h * 0.42,
    slitBottom: h * 0.58,
    slitHalfWidth: h * 0.018,
  };
}

function drawApparatus(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  distinguishability: number
) {
  const layout = layoutFor(w, h);
  const { barrierX, sourceX, centerY, slitTop, slitBottom, slitHalfWidth } = layout;
  ctx.fillStyle = "#6ad0ff";
  ctx.beginPath();
  ctx.arc(sourceX, centerY, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#555b6d";
  ctx.fillRect(barrierX, 0, 4, slitTop - slitHalfWidth);
  ctx.fillRect(barrierX, slitTop + slitHalfWidth, 4, slitBottom - slitTop - 2 * slitHalfWidth);
  ctx.fillRect(barrierX, slitBottom + slitHalfWidth, 4, h - slitBottom - slitHalfWidth);
  ctx.font = "10px monospace";
  ctx.textAlign = "right";
  ctx.fillStyle = "#a8adbd";
  ctx.fillText("A", barrierX - 6, slitTop + 3);
  ctx.fillText("B", barrierX - 6, slitBottom + 3);
  if (distinguishability > 0) {
    ctx.save();
    ctx.globalAlpha = distinguishability;
    ctx.fillStyle = "#ffb45a";
    for (const y of [slitTop, slitBottom])
      ctx.fillRect(barrierX + 6, y - slitHalfWidth, 5, 2 * slitHalfWidth);
    ctx.restore();
  }
  return layout;
}

function drawDensity(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  visibility: number,
  layout: Layout
) {
  const curveX = w * 0.76;
  const curveWidth = w * 0.2;
  ctx.fillStyle = "#1a1a2e";
  ctx.fillRect(layout.screenX, h * 0.05, w * 0.065, h * 0.9);
  ctx.strokeStyle = "#a9dcff";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const u = (2 * i) / 240 - 1;
    const x = curveX + screenDensity(u, visibility) * curveWidth;
    const y = h * (0.5 + 0.45 * u);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.fillStyle = "#a8adbd";
  ctx.font = "10px monospace";
  ctx.textAlign = "center";
  ctx.fillText("落点", layout.screenX + w * 0.0325, Math.max(10, h * 0.04));
  ctx.fillText("理论分布", curveX + curveWidth / 2, Math.max(10, h * 0.04));
}

function drawHits(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  hits: SlitHit[],
  layout: Layout
) {
  ctx.fillStyle = "rgba(106,208,255,0.75)";
  for (const hit of hits) {
    ctx.beginPath();
    ctx.arc(
      layout.screenX + (0.01 + 0.045 * hit.spread) * w,
      h * (0.5 + 0.45 * hit.position),
      1.2,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
}

export function drawDoubleSlit(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  distinguishability: number,
  hits: SlitHit[]
) {
  const gradient = ctx.createLinearGradient(0, 0, 0, h);
  gradient.addColorStop(0, "#060814");
  gradient.addColorStop(1, "#0f1320");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  const layout = drawApparatus(ctx, w, h, distinguishability);
  drawDensity(ctx, w, h, fringeVisibility(distinguishability), layout);
  drawHits(ctx, w, h, hits, layout);
}
