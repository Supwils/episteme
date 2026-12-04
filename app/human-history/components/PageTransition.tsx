"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

// The wrapper is always the same <div> (swapping it for a fragment remounted the
// whole page), and the settled state carries no transform: even translateY(0)
// makes this div the containing block for fixed children such as the reading
// progress bar. Reduced-motion readers get the instant change from the global
// prefers-reduced-motion rule in app/globals.css.
const ENTERING_STYLE = { opacity: 0, transform: "translateY(8px)" } as const;
const TRANSITION = "opacity 0.4s ease, transform 0.4s ease";

const subscribeToNothing = () => () => {};

// React reads the server snapshot on the server and while hydrating, and the
// client snapshot when the layout mounts during a soft navigation. Only that
// second case may start hidden: server HTML must be readable before (or
// without) JavaScript.
function useRenderedFromServerMarkup() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => false,
    () => true
  );
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const fromServerMarkup = useRenderedFromServerMarkup();
  const [entering, setEntering] = useState(!fromServerMarkup);

  useEffect(() => {
    if (!entering) return;
    const frame = requestAnimationFrame(() => setEntering(false));
    return () => cancelAnimationFrame(frame);
  }, [entering]);

  return (
    <div
      style={entering ? { ...ENTERING_STYLE, transition: TRANSITION } : { transition: TRANSITION }}
    >
      {children}
    </div>
  );
}
