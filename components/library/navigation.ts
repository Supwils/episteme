import {
  useEffect,
  useRef,
  type Touch,
  type TouchEvent,
  type KeyboardEvent as ReactKey,
} from "react";

function turnWithKey(event: KeyboardEvent, move: (step: number) => void) {
  if (
    event.target instanceof HTMLInputElement ||
    event.target instanceof HTMLSelectElement ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.isComposing ||
    event.defaultPrevented
  )
    return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  event.stopPropagation();
  move(event.key === "ArrowLeft" ? -1 : 1);
}

export function usePageNavigation(move: (step: number) => void, desk = false) {
  const origin = useRef<Touch | undefined>(undefined);
  useEffect(() => {
    if (!desk) return;
    const handle = (event: KeyboardEvent) => {
      if (event.target === document.body && !document.querySelector("dialog[open]"))
        turnWithKey(event, move);
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [desk, move]);
  return {
    onKeyDown(event: ReactKey) {
      turnWithKey(event.nativeEvent, move);
    },
    onTouchStart(event: TouchEvent) {
      origin.current = event.touches.length === 1 ? event.touches[0] : undefined;
    },
    onTouchEnd(event: TouchEvent) {
      const start = origin.current;
      const end = event.changedTouches[0];
      origin.current = undefined;
      if (
        !start ||
        !end ||
        start.identifier !== end.identifier ||
        !window.getSelection()?.isCollapsed
      )
        return;
      const dx = end.clientX - start.clientX;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5) {
        move(dx < 0 ? 1 : -1);
      }
    },
  };
}
