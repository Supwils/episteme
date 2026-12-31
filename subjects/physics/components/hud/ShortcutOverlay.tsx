"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Close } from "./icons";

type Shortcut = { keys: string[]; desc: string };

const ROWS: Shortcut[] = [
  { keys: ["↑", "↓"], desc: "换到上一个或下一个主题" },
  { keys: ["←", "→"], desc: "物理板块：上一页、下一页" },
  { keys: ["1", "…", "9"], desc: "直接跳到第几个主题" },
  { keys: ["O"], desc: "展开当前主题的讲解" },
  { keys: ["Esc"], desc: "关闭讲解或本面板" },
  { keys: ["?"], desc: "打开本面板" },
];

/**
 * Visual cheat-sheet for the global keyboard navigation. Toggled from
 * KeyboardNav by pressing "?" (Shift+/). Esc dismisses. Esc passthrough
 * is handled by KeyboardNav.
 */
export function ShortcutOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            key="catcher"
            aria-hidden
            onClick={onClose}
            className="bg-scrim fixed inset-0 z-50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          />
          <motion.div
            key="panel"
            role="dialog"
            aria-label="快捷键"
            className="hud-capsule fixed top-1/2 left-1/2 z-50 w-[min(420px,92vw)] -translate-x-1/2 -translate-y-1/2 px-6 py-5"
            initial={{ opacity: 0, scale: 0.96, y: "-46%" }}
            animate={{ opacity: 1, scale: 1, y: "-50%" }}
            exit={{ opacity: 0, scale: 0.96, y: "-46%" }}
            transition={{ duration: 0.22, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="flex items-center justify-between pb-3">
              <span className="text-fg-primary text-base font-semibold">快捷键</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭快捷键"
                className="border-fg-disabled/40 text-fg-secondary hover:border-fg-secondary hover:text-fg-primary ease-product flex h-9 w-9 items-center justify-center border transition-colors duration-150"
              >
                <Close className="h-3 w-3" />
              </button>
            </div>
            <ul className="divide-fg-disabled/20 divide-y">
              {ROWS.map((row) => (
                <li key={row.keys.join("-")} className="flex items-center gap-4 py-2.5">
                  <span className="flex shrink-0 gap-1">
                    {row.keys.map((k) => (
                      <kbd
                        key={k}
                        className="border-fg-disabled/50 text-fg-primary bg-bg-elevated/40 inline-flex h-7 min-w-7 items-center justify-center rounded-md border px-1.5 font-mono text-xs"
                      >
                        {k}
                      </kbd>
                    ))}
                  </span>
                  <span className="text-fg-secondary text-sm leading-snug">{row.desc}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
