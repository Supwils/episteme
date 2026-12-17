const paths = {
  back: "M14 5l-7 7 7 7",
  next: "M10 5l7 7-7 7",
  book: "M12 6C9 4 5 3.5 2 4v15c3-.5 7 0 10 2 3-2 7-2.5 10-2V4c-3-.5-7 0-10 2Zm0 0v15",
  search: "M20.8 21 16 16M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0",
  expand: "M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6",
  shrink: "M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6",
  close: "M6 6l12 12M6 18 18 6",
  contents: "M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",
  link: "M10 5H4v15h15v-6M14 4h6v6m-9 3 9-9",
  down: "M6 9l6 6 6-6",
};

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Ornament() {
  return (
    <svg viewBox="0 0 132 32" fill="none" aria-hidden="true" className="lib-ornament">
      <path
        d="M0 16h120m-52 0q16 0 26-10c1 5-3 8-8 10 5 2 9 5 8 10q-10-10-26-10Zm25 0 12-6 10 6-10 6Z"
        stroke="currentColor"
      />
      <path
        d="m102 16 3-3 3 3-3 3Zm9 0q12-1 13-14 1 13 8 14-7 1-8 14-1-13-13-14ZM52 16l5-2 6 2-6 2Z"
        fill="currentColor"
      />
    </svg>
  );
}
