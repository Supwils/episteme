export interface ScrollFrameSnapshot {
  progress: number;
  scrollY: number;
}

type ScrollFrameSubscriber = (snapshot: ScrollFrameSnapshot) => void;

const sources = new WeakMap<Window | HTMLElement, ReturnType<typeof createScrollSource>>();

export function getReadingScrollContainer(element: Element | null | undefined) {
  return element?.closest<HTMLElement>("[data-reading-scroll-container]") ?? null;
}

function createScrollSource(target: Window | HTMLElement, container: HTMLElement | null) {
  const subscribers = new Set<ScrollFrameSubscriber>();
  let frameId: number | null = null;

  function readSnapshot(): ScrollFrameSnapshot {
    const scrollY = container?.scrollTop ?? window.scrollY;
    const scrollHeight = container?.scrollHeight ?? document.documentElement.scrollHeight;
    const viewportHeight = container?.clientHeight ?? window.innerHeight;
    const maxScroll = Math.max(0, scrollHeight - viewportHeight);
    return { progress: maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0, scrollY };
  }

  function schedule() {
    if (frameId !== null) return;
    frameId = window.requestAnimationFrame(() => {
      frameId = null;
      const snapshot = readSnapshot();
      subscribers.forEach((subscriber) => subscriber(snapshot));
    });
  }

  target.addEventListener("scroll", schedule, { passive: true });
  return {
    subscribe(subscriber: ScrollFrameSubscriber) {
      subscribers.add(subscriber);
      subscriber(readSnapshot());
      return () => {
        if (!subscribers.delete(subscriber) || subscribers.size > 0) return;
        target.removeEventListener("scroll", schedule);
        if (frameId !== null) window.cancelAnimationFrame(frameId);
        sources.delete(target);
      };
    },
  };
}

/** Shares one passive, frame-throttled scroll listener per scrolling surface. */
export function subscribeToScrollFrame(
  subscriber: ScrollFrameSubscriber,
  container: HTMLElement | null = null
): () => void {
  const target = container ?? window;
  let source = sources.get(target);
  if (!source) {
    source = createScrollSource(target, container);
    sources.set(target, source);
  }
  return source.subscribe(subscriber);
}
