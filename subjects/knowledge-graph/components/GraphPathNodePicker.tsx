"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { clsx } from "clsx";
import type { GraphNode } from "../data/types";
import { DOMAIN_META } from "./detail-panel/constants";

type GraphPathNodePickerProps = {
  label: string;
  value: string | null;
  nodes: GraphNode[];
  excludedId: string | null;
  onSelect: (id: string) => void;
};

export function GraphPathNodePicker({
  label,
  value,
  nodes,
  excludedId,
  onSelect,
}: GraphPathNodePickerProps) {
  const id = useId();
  const listId = `${id}-options`;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const selectedNode = value ? nodes.find((node) => node.id === value) : undefined;
  const options = useMemo(() => {
    if (!open) return [];
    const term = query.trim().toLowerCase();
    const matches: GraphNode[] = [];
    for (const node of nodes) {
      if (node.id === excludedId) continue;
      if (!node.label.toLowerCase().includes(term) && !node.id.toLowerCase().includes(term))
        continue;
      matches.push(node);
      if (matches.length === 20) break;
    }
    return matches;
  }, [excludedId, nodes, open, query]);
  const expanded = open && options.length > 0;
  const activeIndex = activeNodeId ? options.findIndex((node) => node.id === activeNodeId) : -1;
  const activeOptionId = activeIndex >= 0 ? `${listId}-${activeNodeId}` : undefined;

  useEffect(() => {
    if (activeOptionId)
      document.getElementById(activeOptionId)?.scrollIntoView({ block: "nearest" });
  }, [activeOptionId]);

  function close() {
    setOpen(false);
    setQuery("");
    setActiveNodeId(null);
  }

  // After a choice or Escape the field keeps focus and shows the chosen label.
  // Selecting it lets the next keystroke start a new search instead of extending the label.
  useEffect(() => {
    const input = inputRef.current;
    if (!open && input && document.activeElement === input) input.select();
  }, [open, value]);

  function choose(node: GraphNode) {
    onSelect(node.id);
    close();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      if (!options.length) return;
      const index =
        event.key === "ArrowDown"
          ? (activeIndex + 1) % options.length
          : activeIndex > 0
            ? activeIndex - 1
            : options.length - 1;
      setActiveNodeId(options[index]?.id ?? null);
    } else if (event.key === "Enter" && expanded) {
      event.preventDefault();
      choose(options[Math.max(activeIndex, 0)]!);
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-fg-muted text-[10px] font-medium">
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={expanded}
        aria-controls={expanded ? listId : undefined}
        aria-activedescendant={activeOptionId}
        autoComplete="off"
        value={open ? query : (selectedNode?.label ?? "")}
        placeholder={`搜索${label}节点…`}
        onChange={(event) => {
          setQuery(event.target.value);
          setActiveNodeId(null);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={close}
        onKeyDown={handleKeyDown}
        className="border-border-faint text-fg-secondary placeholder:text-fg-disabled focus:border-accent-gold/40 w-full rounded-lg border bg-[var(--input-bg)] px-2.5 py-1.5 text-xs outline-none"
      />
      {expanded ? (
        <div
          id={listId}
          role="listbox"
          aria-label={`${label}候选节点`}
          className="border-border-faint bg-bg-floating max-h-36 overflow-y-auto overscroll-contain rounded-lg border"
        >
          {options.map((node) => {
            const active = node.id === activeNodeId;
            return (
              <button
                key={node.id}
                id={`${listId}-${node.id}`}
                type="button"
                role="option"
                tabIndex={-1}
                aria-selected={active}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(node)}
                className={clsx(
                  "text-fg-secondary flex w-full items-center gap-2 px-2.5 py-1.5 text-left text-xs",
                  active ? "bg-accent-gold/15" : "hover:bg-[var(--hover-bg)]"
                )}
              >
                <span className="min-w-0 flex-1 truncate">{node.label}</span>
                <span className="text-fg-muted shrink-0 text-[10px]">
                  {DOMAIN_META[node.domain].label}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
      <div role="status">
        {open && !expanded ? (
          <p className="text-fg-muted text-[11px]">当前筛选下没有匹配的节点。</p>
        ) : null}
      </div>
    </div>
  );
}
