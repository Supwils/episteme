import { useCallback, useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { MAP_PLATE } from "@/subjects/history/lib/historical-map-data";

type ViewBox = { x: number; y: number; w: number; h: number };

/** Europe, Africa and Asia, where most of the records are. */
const HOME: ViewBox = { x: 410, y: 60, w: 440, h: 275 };
const MIN_WIDTH = 110;

function resized(view: ViewBox, factor: number, focusX: number, focusY: number): ViewBox {
  const w = Math.max(MIN_WIDTH, Math.min(MAP_PLATE.width * 1.1, view.w * factor));
  const ratio = w / view.w;
  return {
    x: focusX - (focusX - view.x) * ratio,
    y: focusY - (focusY - view.y) * ratio,
    w,
    h: view.h * ratio,
  };
}

/** The drawing is letterboxed, so the tighter of the two axes sets the scale. */
function unitsPerPixel(view: ViewBox, width: number, height: number): number {
  return width && height ? Math.max(view.w / width, view.h / height) : 1;
}

export function useMapViewport(svgRef: RefObject<SVGSVGElement | null>) {
  const [viewBox, setViewBox] = useState(HOME);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef<{ x: number; y: number; view: ViewBox } | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const measure = () => {
      const { width, height } = svg.getBoundingClientRect();
      setSize({ width, height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(svg);
    // React attaches wheel listeners as passive, so preventDefault there cannot stop the page scrolling.
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = svg.getBoundingClientRect();
      setViewBox((view) => {
        const scale = unitsPerPixel(view, rect.width, rect.height);
        const x = view.x + view.w / 2 + (event.clientX - rect.left - rect.width / 2) * scale;
        const y = view.y + view.h / 2 + (event.clientY - rect.top - rect.height / 2) * scale;
        return resized(view, event.deltaY > 0 ? 1.1 : 0.9, x, y);
      });
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      observer.disconnect();
      svg.removeEventListener("wheel", onWheel);
    };
  }, [svgRef]);

  const stop = useCallback(() => {
    setIsPanning(false);
    panStart.current = null;
  }, []);

  return {
    viewBox,
    unit: unitsPerPixel(viewBox, size.width, size.height),
    isPanning,
    zoom: (factor: number) =>
      setViewBox((view) => resized(view, factor, view.x + view.w / 2, view.y + view.h / 2)),
    reset: () => setViewBox(HOME),
    panHandlers: {
      onPointerDown(event: PointerEvent) {
        if (event.button !== 0) return;
        setIsPanning(true);
        panStart.current = { x: event.clientX, y: event.clientY, view: viewBox };
        // Capturing while the pointer is on a city would swallow its click.
        if (event.target === event.currentTarget)
          event.currentTarget.setPointerCapture?.(event.pointerId);
      },
      onPointerMove(event: PointerEvent) {
        const start = panStart.current;
        const rect = svgRef.current?.getBoundingClientRect();
        if (!start || !rect) return;
        const scale = unitsPerPixel(start.view, rect.width, rect.height);
        setViewBox({
          ...start.view,
          x: start.view.x - (event.clientX - start.x) * scale,
          y: start.view.y - (event.clientY - start.y) * scale,
        });
      },
      onPointerUp: stop,
      onPointerCancel: stop,
      onPointerLeave: stop,
    },
  };
}
