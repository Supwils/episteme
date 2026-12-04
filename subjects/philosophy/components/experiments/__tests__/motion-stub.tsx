import { createElement, forwardRef, type ReactNode } from "react";
import { vi } from "vitest";

/**
 * Stand-in for framer-motion in the experiment tests. Real animations never
 * settle in happy-dom, and AnimatePresence would keep an exiting panel mounted;
 * the tests are about state, labels and whether a loop was requested at all.
 * An element asked to repeat forever is marked with `data-motion-loop`.
 */
const MOTION_ONLY_PROPS = ["animate", "initial", "exit", "transition", "whileHover", "whileTap"];

export const useReducedMotion = vi.fn<() => boolean | null>(() => false);

type StubProps = Record<string, unknown> & { children?: ReactNode };

function createStub(tag: string) {
  return forwardRef<Element, StubProps>(function MotionStub(props, ref) {
    const domProps: Record<string, unknown> = { ...props, ref };
    for (const name of MOTION_ONLY_PROPS) delete domProps[name];
    const transition = props.transition as { repeat?: number } | undefined;
    if (transition?.repeat === Infinity) domProps["data-motion-loop"] = "true";
    return createElement(tag, domProps);
  });
}

const stubs = new Map<string, ReturnType<typeof createStub>>();

export const motion = new Proxy(
  {},
  {
    get(_target, tag: string) {
      const existing = stubs.get(tag);
      if (existing) return existing;
      const stub = createStub(tag);
      stubs.set(tag, stub);
      return stub;
    },
  }
);

export function AnimatePresence({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}
