export function TriangleAreas({ squareOnHypotenuse }: { squareOnHypotenuse: boolean }) {
  const hypotenuseShape = squareOnHypotenuse
    ? "90,60 150,-20 230,40 170,120"
    : "90,60 120,20 200,80 170,120";
  return (
    <svg
      className="block max-h-52 w-full bg-[var(--color-bg-raised,var(--color-bg-panel))]"
      viewBox="47 -26 194 198"
      aria-hidden="true"
    >
      <g fill="var(--exhibit-accent)" fillOpacity=".22" stroke="currentColor" strokeWidth="1.3">
        <polygon points="60,60 90,60 90,120 60,120" />
        <polygon points="90,120 170,120 170,160 90,160" />
        <polygon points={hypotenuseShape} />
      </g>
      <polygon points="90,60 90,120 170,120" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M90 109H101V120" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <g fill="currentColor" textAnchor="middle" fontSize="13">
        <text x="75" y="94">
          18
        </text>
        <text x="130" y="145">
          32
        </text>
        <text x={squareOnHypotenuse ? 160 : 145} y={squareOnHypotenuse ? 54 : 74}>
          {squareOnHypotenuse ? 100 : 50}
        </text>
      </g>
    </svg>
  );
}
