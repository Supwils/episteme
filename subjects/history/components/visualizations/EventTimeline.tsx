"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  CATEGORY_META,
  ERA_FILTERS,
  FEATURED_EVENTS,
  formatFeaturedYear,
} from "../../lib/featured-timeline";

export interface EventTimelineProps {
  className?: string;
}

export default function EventTimeline({ className }: EventTimelineProps) {
  const [expandedEvent, setExpandedEvent] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeEra, setActiveEra] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  const filteredEvents = useMemo(() => {
    let events = FEATURED_EVENTS;
    if (activeCategory) {
      events = events.filter((e) => e.cat === activeCategory);
    }
    if (activeEra) {
      events = events.filter((e) => e.era === activeEra);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      events = events.filter(
        (e) => e.title.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q)
      );
    }
    return events;
  }, [activeCategory, activeEra, searchQuery]);

  const handleToggle = useCallback((index: number) => {
    setExpandedEvent((prev) => (prev === index ? null : index));
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set(prev).add(idx));
          }
        }
      },
      { threshold: 0.15 }
    );
    return () => observerRef.current?.disconnect();
  }, []);

  const itemRefCallback = useCallback((el: HTMLDivElement | null, index: number) => {
    if (el) {
      el.setAttribute("data-index", String(index));
      observerRef.current?.observe(el);
    }
  }, []);

  return (
    <section className={className} style={{ width: "100%" }}>
      <div style={controlsStyle}>
        <input
          type="text"
          placeholder="搜索事件..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={searchInputStyle}
          aria-label="搜索历史事件"
        />
        <div style={filterRowStyle}>
          <span style={filterLabelStyle}>分类：</span>
          <button
            style={{
              ...chipStyle,
              ...(activeCategory === null ? chipActiveStyle : {}),
            }}
            onClick={() => setActiveCategory(null)}
          >
            全部
          </button>
          {Object.entries(CATEGORY_META).map(([key, meta]) => (
            <button
              key={key}
              style={{
                ...chipStyle,
                borderColor: meta.color,
                ...(activeCategory === key
                  ? { background: `${meta.color}40`, color: "var(--color-fg-primary)" }
                  : {}),
              }}
              onClick={() => setActiveCategory((prev) => (prev === key ? null : key))}
            >
              {meta.label}
            </button>
          ))}
        </div>
        <div style={filterRowStyle}>
          <span style={filterLabelStyle}>时代：</span>
          <button
            style={{
              ...chipStyle,
              ...(activeEra === null ? chipActiveStyle : {}),
            }}
            onClick={() => setActiveEra(null)}
          >
            全部
          </button>
          {ERA_FILTERS.map((era) => (
            <button
              key={era.id}
              style={{
                ...chipStyle,
                ...(activeEra === era.id ? chipActiveStyle : {}),
              }}
              onClick={() => setActiveEra((prev) => (prev === era.id ? null : era.id))}
            >
              {era.label}
            </button>
          ))}
        </div>
      </div>

      {filteredEvents.length === 0 && (
        <p style={{ textAlign: "center", color: "var(--color-fg-muted)", padding: "48px 0" }}>
          没有匹配的事件
        </p>
      )}

      <div style={timelineContainerStyle}>
        <div style={verticalLineStyle} />
        {filteredEvents.map((event, index) => {
          const isLeft = index % 2 === 0;
          const isExpanded = expandedEvent === index;
          const catColor = CATEGORY_META[event.cat]?.color ?? "#C8A951";
          const isVisible = visibleItems.has(index);

          return (
            <div
              key={`${event.title}-${event.year}`}
              ref={(el) => itemRefCallback(el, index)}
              style={{
                ...eventRowStyle,
                justifyContent: isLeft ? "flex-end" : "flex-start",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : `translateY(30px)`,
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              <div
                style={{
                  ...(isLeft ? eventCardLeftStyle : eventCardRightStyle),
                  cursor: "pointer",
                }}
                onClick={() => handleToggle(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleToggle(index);
                  }
                }}
                aria-expanded={isExpanded}
              >
                <div style={eventCardHeaderStyle}>
                  <span
                    style={{
                      ...categoryDotStyle,
                      background: catColor,
                      boxShadow: `0 0 8px ${catColor}60`,
                    }}
                  />
                  <span style={yearBadgeStyle}>{formatFeaturedYear(event.year)}</span>
                  <span
                    style={{
                      ...categoryLabelStyle,
                      color: `color-mix(in oklab, ${catColor} 42%, var(--color-fg-primary))`,
                      borderColor: `${catColor}40`,
                    }}
                  >
                    {CATEGORY_META[event.cat]?.label ?? event.cat}
                  </span>
                </div>
                <h3 style={eventTitleStyle}>{event.title}</h3>
                <p style={eventDescStyle}>{event.desc}</p>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={expandedBodyStyle}>{event.longDesc ?? event.desc}</div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div style={expandIndicatorStyle}>{isExpanded ? "收起 ▴" : "展开 ▾"}</div>
              </div>

              <div
                style={{
                  ...nodeDotStyle,
                  background: catColor,
                  boxShadow: `0 0 0 4px ${catColor}30, 0 0 12px ${catColor}40`,
                  left: isLeft ? "calc(50% - 8px)" : "calc(50% - 8px)",
                }}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}

const controlsStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 12,
  padding: "0 16px 24px",
};

const searchInputStyle: React.CSSProperties = {
  background: "var(--input-bg, var(--color-bg-elevated))",
  border: "1px solid var(--color-border-subtle)",
  borderRadius: 8,
  padding: "10px 16px",
  color: "var(--color-fg-primary)",
  fontSize: 14,
  outline: "none",
  width: "100%",
  maxWidth: 400,
};

const filterRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  flexWrap: "wrap",
};

const filterLabelStyle: React.CSSProperties = {
  fontSize: 12,
  color: "var(--color-fg-muted)",
  minWidth: 40,
};

const chipStyle: React.CSSProperties = {
  background: "transparent",
  border: "1px solid var(--color-border-subtle)",
  borderRadius: 16,
  padding: "4px 14px",
  fontSize: 12,
  color: "var(--color-fg-secondary)",
  cursor: "pointer",
  transition: "all 0.2s",
  whiteSpace: "nowrap",
};

// Active chips tint the fill and keep ink-coloured text: gold or white text on
// these fills failed AA in one theme or the other.
const chipActiveStyle: React.CSSProperties = {
  background: "rgba(200,169,81,0.25)",
  borderColor: "#C8A951",
  color: "var(--color-fg-primary)",
};

const timelineContainerStyle: React.CSSProperties = {
  position: "relative",
  maxWidth: 900,
  margin: "0 auto",
  padding: "0 16px",
};

const verticalLineStyle: React.CSSProperties = {
  position: "absolute",
  left: "50%",
  top: 0,
  bottom: 0,
  width: 2,
  background:
    "linear-gradient(to bottom, transparent, rgba(200,169,81,0.3) 5%, rgba(200,169,81,0.3) 95%, transparent)",
  transform: "translateX(-50%)",
};

const eventRowStyle: React.CSSProperties = {
  position: "relative",
  display: "flex",
  width: "100%",
  marginBottom: 32,
  alignItems: "flex-start",
};

const eventCardBaseStyle: React.CSSProperties = {
  width: "calc(50% - 40px)",
  background: "var(--color-bg-elevated)",
  border: "1px solid var(--color-border-faint)",
  borderRadius: 12,
  padding: "16px 20px",
  transition: "border-color 0.2s, background 0.2s",
};

const eventCardLeftStyle: React.CSSProperties = {
  ...eventCardBaseStyle,
  marginRight: 40,
  textAlign: "right",
};

const eventCardRightStyle: React.CSSProperties = {
  ...eventCardBaseStyle,
  marginLeft: 40,
  textAlign: "left",
};

const eventCardHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  marginBottom: 6,
};

const categoryDotStyle: React.CSSProperties = {
  width: 8,
  height: 8,
  borderRadius: "50%",
  flexShrink: 0,
};

const yearBadgeStyle: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 600,
  color: "var(--color-fg-secondary)",
};

const categoryLabelStyle: React.CSSProperties = {
  fontSize: 10,
  padding: "1px 8px",
  border: "1px solid",
  borderRadius: 10,
};

const eventTitleStyle: React.CSSProperties = {
  fontSize: 16,
  fontWeight: 700,
  color: "var(--color-fg-primary)",
  margin: "0 0 4px",
  lineHeight: 1.4,
};

const eventDescStyle: React.CSSProperties = {
  fontSize: 13,
  color: "var(--color-fg-secondary)",
  margin: 0,
  lineHeight: 1.6,
};

const expandedBodyStyle: React.CSSProperties = {
  fontSize: 13,
  color: "var(--color-fg-secondary)",
  lineHeight: 1.8,
  paddingTop: 12,
  borderTop: "1px solid var(--color-border-faint)",
  marginTop: 12,
  whiteSpace: "pre-line",
};

// History's parchment muted ink falls under 4.5:1 on its raised card fill.
const expandIndicatorStyle: React.CSSProperties = {
  fontSize: 11,
  color: "var(--color-fg-secondary)",
  marginTop: 8,
};

const nodeDotStyle: React.CSSProperties = {
  position: "absolute",
  top: 18,
  width: 16,
  height: 16,
  borderRadius: "50%",
  zIndex: 2,
};
