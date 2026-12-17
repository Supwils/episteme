import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useCoverMotion(
  book: RefObject<HTMLDivElement | null>,
  cover: RefObject<HTMLDivElement | null>,
  source: DOMRect,
  close: () => void
) {
  const motion = useRef<Animation[]>([]);
  const closing = useRef(false);

  useEffect(() => {
    const binding = book.current!;
    const front = cover.current!;
    if (reduced() || typeof front.animate !== "function") return;
    front.style.visibility = "visible";
    const target = front.getBoundingClientRect();
    const x = source.left - target.left;
    const y = source.top - target.top + (source.height - target.height) / 2;
    const scale = `scale(${source.width / target.width}, ${source.height / target.height})`;
    const offset = binding.clientWidth > target.width * 1.5 ? "-50%" : "0%";
    const timing = { duration: 1120, fill: "both" as const };
    motion.current = [
      front.animate(
        [
          { transform: `translate(${x}px, ${y}px) ${scale}`, easing: "cubic-bezier(.2,.65,.2,1)" },
          {
            transform: `translateX(${offset}) scale(.94) rotateY(-12deg)`,
            offset: 0.36,
            easing: "ease-in-out",
          },
          { transform: "translateX(0%) rotateY(-180deg)", opacity: 1, offset: 0.95 },
          { transform: "rotateY(-180deg)", opacity: 0 },
        ],
        timing
      ),
      binding.animate(
        [
          { transform: "scale(.88)", opacity: 0 },
          { transform: "scale(.88)", opacity: 0, offset: 0.32, easing: "ease-out" },
          { transform: "scale(1)", opacity: 1 },
        ],
        timing
      ),
    ];
    return () => {
      front.style.visibility = "";
      for (const animation of motion.current) animation.cancel();
    };
  }, [book, cover, source]);

  return () => {
    if (closing.current) return;
    if (!motion.current.length || reduced()) return close();
    closing.current = true;
    for (const animation of motion.current) {
      animation.playbackRate = -1.5;
      animation.play();
    }
    motion.current[0]!.onfinish = close;
  };
}

// Only the temporary moving paper is cloned. The live pages stay selectable and focusable.
function copyPrint(page: HTMLElement, target: HTMLElement, side: "left" | "right") {
  const print = page.cloneNode(true) as HTMLElement;
  print.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
  target.dataset.side = side;
  target.replaceChildren(print);
}

export function usePageTurn() {
  const print = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const pending = useRef<number>(0);
  const prepare = (step: number) => {
    if (reduced() || !layer.current || !print.current) return;
    const sheet = layer.current;
    sheet.removeAttribute("data-turn");
    copyPrint(print.current, sheet.querySelector(".lib-still")!, step > 0 ? "left" : "right");
    copyPrint(print.current, sheet.querySelector(".lib-recto")!, step > 0 ? "right" : "left");
    pending.current = step;
  };
  useLayoutEffect(() => {
    const step = pending.current;
    if (!step) return;
    pending.current = 0;
    const sheet = layer.current!;
    copyPrint(print.current!, sheet.querySelector(".lib-verso")!, step > 0 ? "left" : "right");
    // Restart even if a second keypress arrives in the middle of a turn.
    void sheet.offsetWidth;
    sheet.dataset.turn = step > 0 ? "forward" : "backward";
  });
  return { print, layer, prepare };
}

export function clearPaper(layer: HTMLElement) {
  layer.removeAttribute("data-turn");
  layer.querySelectorAll("[data-side]").forEach((side) => side.replaceChildren());
}
