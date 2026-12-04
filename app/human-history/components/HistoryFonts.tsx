"use client";

import { useEffect } from "react";
import { preconnect, preload } from "react-dom";

export const HISTORY_FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&family=Noto+Sans+SC:wght@400;500;600&family=Ma+Shan+Zheng&display=swap";
const LINK_ID = "human-history-fonts";

// The stylesheet is attached after hydration instead of being @import-ed by
// globals.css or rendered as a <link>: either of those makes first paint wait
// on fonts.googleapis.com. Text paints in the fallback stacks of base.css and
// swaps when the faces arrive. The preload only starts the download early.
// next/font is not an option for these CJK families: it emits hundreds of
// subset files against the 15000-file deployment cap.
export default function HistoryFonts() {
  preconnect("https://fonts.gstatic.com", { crossOrigin: "anonymous" });
  preload(HISTORY_FONT_CSS, { as: "style" });

  useEffect(() => {
    if (document.getElementById(LINK_ID)) return;
    const link = document.createElement("link");
    link.id = LINK_ID;
    link.rel = "stylesheet";
    link.href = HISTORY_FONT_CSS;
    document.head.appendChild(link);
  }, []);

  return null;
}
