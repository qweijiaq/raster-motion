"use client";

import React, { useState } from "react";
import { BookCoverArtwork } from "@/assets/editorial-art";
import type { Lang } from "@/lib/preferences";

export interface TypographicInversionDemoProps {
  lang: Lang;
  sceneId: string;
  duration: number;
  shift: number;
  speedScale?: number;
  reducedMotion?: boolean;
  compact?: boolean;
}

const ITEMS = {
  index: [
    {
      id: "facade",
      code: "01",
      title: { en: "Facade", zh: "巴塞尔西立面" },
      photo: "facade" as const,
    },
    {
      id: "station",
      code: "02",
      title: { en: "Clock", zh: "四号站台时钟" },
      photo: "station" as const,
    },
    {
      id: "bridge",
      code: "03",
      title: { en: "Bridge", zh: "利马特河桥" },
      photo: "bridge" as const,
    },
  ],
  books: [
    {
      id: "grid",
      code: "B1",
      title: { en: "Grid Systems", zh: "网格系统手册" },
      book: "grid" as const,
    },
    {
      id: "type",
      code: "B2",
      title: { en: "New Typography", zh: "新排版主义" },
      book: "type" as const,
    },
    {
      id: "color",
      code: "B3",
      title: { en: "Signal & Contrast", zh: "信号色与对比" },
      book: "color" as const,
    },
  ],
};

export function TypographicInversionDemo({
  lang,
  sceneId,
  duration,
  shift,
  speedScale = 1,
  reducedMotion = false,
  compact = false,
}: TypographicInversionDemoProps) {
  const isBooks = sceneId === "books";
  const rows = isBooks ? ITEMS.books : ITEMS.index;
  const [activeId, setActiveId] = useState(rows[0].id);
  const [tick, setTick] = useState(0);

  const active = rows.find((r) => r.id === activeId) ?? rows[0];
  const dur = reducedMotion ? 0 : Math.round(duration / speedScale);

  const select = (id: string) => {
    if (id === activeId) return;
    setActiveId(id);
    setTick((t) => t + 1);
  };

  return (
    <div
      className={`w-full h-full index-preview grid grid-cols-[55%_45%] bg-[var(--bg-surface)] text-[var(--ink-primary)] overflow-hidden`}
    >
      {/* Left: Curtain wipe index rows */}
      <div className="flex flex-col justify-center px-5 sm:px-7 py-5">
        <div className="flex flex-col gap-1">
          {rows.map((row) => {
            const isActive = row.id === active.id;
            return (
              <button
                key={row.id}
                type="button"
                onMouseEnter={() => select(row.id)}
                onFocus={() => select(row.id)}
                onClick={() => select(row.id)}
                className="relative w-full text-left flex items-center justify-between gap-3 px-3 py-4 sm:py-5 border-0 bg-transparent cursor-pointer overflow-hidden isolate"
              >
                {/* Curtain background wiping smoothly from bottom */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[var(--ink-primary)] origin-bottom"
                  style={{
                    transform: isActive ? "scaleY(1)" : "scaleY(0)",
                    transition: `transform ${dur}ms cubic-bezier(.26,.16,.17,1)`,
                  }}
                />

                <div
                  className="flex items-center gap-3.5 min-w-0"
                  style={{
                    transform: isActive
                      ? `translateX(${shift}px)`
                      : "translateX(0px)",
                    transition: `transform ${dur}ms cubic-bezier(.26,.16,.17,1)`,
                  }}
                >
                  <span
                    className={`text-[11px] font-mono-tabular font-semibold transition-colors duration-[160ms] ${
                      isActive
                        ? "text-[var(--accent-swiss)]"
                        : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {row.code}
                  </span>
                  <span
                    className={`text-[16px] sm:text-[18px] font-semibold tracking-[-0.02em] truncate transition-colors duration-[160ms] ${
                      isActive
                        ? "text-[var(--bg-canvas)]"
                        : "text-[var(--ink-primary)]"
                    }`}
                  >
                    {row.title[lang]}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={`text-[13px] transition-[color,transform] duration-[180ms] ${
                    isActive
                      ? "text-[var(--bg-canvas)] translate-x-0 opacity-100"
                      : "text-[var(--ink-muted)] -translate-x-2 opacity-0"
                  }`}
                >
                  →
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Hard-clipped plate reveal with breathing zoom settle */}
      <div
        className={`relative bg-[var(--bg-stage)] overflow-hidden ${compact ? "min-h-[140px]" : ""}`}
      >
        <div
          key={`${active.id}-${tick}`}
          className="absolute inset-0 overflow-hidden"
          style={
            reducedMotion || tick === 0
              ? undefined
              : {
                  animation: `rm-wipe-up ${Math.round(340 / speedScale)}ms cubic-bezier(.26,.16,.17,1) both`,
                }
          }
        >
          <div
            className="w-full h-full"
            style={
              reducedMotion || tick === 0
                ? undefined
                : {
                    animation: `rm-plate-zoom ${Math.round(520 / speedScale)}ms cubic-bezier(.26,.16,.17,1) both`,
                  }
            }
          >
            {"photo" in active && active.photo && (
              <svg
                viewBox="0 0 180 300"
                className="h-full w-full"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden
              >
                <rect
                  width="180"
                  height="300"
                  fill={
                    active.photo === "facade"
                      ? "#ffcb3b"
                      : active.photo === "station"
                        ? "#998be3"
                        : "#ee502f"
                  }
                />
                {Array.from({ length: 14 }, (_, i) =>
                  active.photo === "station" ? (
                    <circle
                      key={i}
                      cx="90"
                      cy={90 + i * 9}
                      r={84 - i * 3}
                      stroke="black"
                      strokeWidth="3"
                      fill="none"
                    />
                  ) : active.photo === "facade" ? (
                    <path
                      key={i}
                      fill="#151515"
                      d={`M${i * 16 - 25} 300v-${i * 13 + 70}l10 -20v300Z`}
                    />
                  ) : (
                    <path
                      key={i}
                      d={`M-40 ${i * 12 + 157}q130 -270 260 0`}
                      stroke="#171717"
                      strokeWidth="5"
                      fill="none"
                    />
                  ),
                )}
              </svg>
            )}
            {"book" in active && active.book && (
              <BookCoverArtwork variant={active.book} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
