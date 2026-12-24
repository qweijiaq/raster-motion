"use client";

import React, { useEffect, useState } from "react";
import { BookCoverArtwork } from "@/assets/editorial-art";
import type { Lang } from "@/lib/preferences";

export interface ModularExpansionDemoProps {
  lang: Lang;
  sceneId: string;
  expandRatio: number;
  duration: number;
  speedScale?: number;
  reducedMotion?: boolean;
  compact?: boolean;
}

const SCENES = {
  architecture: [
    {
      id: "facade",
      code: "01",
      short: { en: "Pavilion", zh: "展馆" },
      title: { en: "Pavilion", zh: "展馆" },
      meta: "Exterior",
      photo: "facade" as const,
    },
    {
      id: "station",
      code: "02",
      short: { en: "Towers", zh: "高楼" },
      title: { en: "Towers", zh: "高楼" },
      meta: "Skyline",
      photo: "station" as const,
    },
    {
      id: "bridge",
      code: "03",
      short: { en: "Interiors", zh: "住宅" },
      title: { en: "Interiors", zh: "住宅" },
      meta: "Residence",
      photo: "bridge" as const,
    },
  ],
  books: [
    {
      id: "grid",
      code: "B1",
      short: { en: "Grid", zh: "网格系统" },
      title: { en: "Grid Systems", zh: "网格系统手册" },
      meta: "1981 · 176 PP",
      book: "grid" as const,
    },
    {
      id: "type",
      code: "B2",
      short: { en: "Type", zh: "新排版" },
      title: { en: "New Typography", zh: "新排版主义" },
      meta: "1928 · 240 PP",
      book: "type" as const,
    },
    {
      id: "color",
      code: "B3",
      short: { en: "Signal", zh: "信号对比" },
      title: { en: "Signal & Contrast", zh: "信号色与对比" },
      meta: "2024 · 128 PP",
      book: "color" as const,
    },
  ],
};

export function ModularExpansionDemo({
  lang,
  sceneId,
  expandRatio,
  duration,
  speedScale = 1,
  reducedMotion = false,
  compact = false,
}: ModularExpansionDemoProps) {
  const items = sceneId === "books" ? SCENES.books : SCENES.architecture;
  const [activeId, setActiveId] = useState(items[0].id);

  useEffect(() => {
    setActiveId(items[0].id);
  }, [sceneId, items]);

  const dur = reducedMotion ? 0 : Math.round(duration / speedScale);
  const restShare = Number(
    ((100 - expandRatio) / (items.length - 1)).toFixed(2),
  );

  return (
    <div
      className={`w-full h-full flex gap-[3px] bg-[var(--bg-canvas)] overflow-hidden ${""}`}
    >
      {items.map((item) => {
        const isActive = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-expanded={isActive}
            onClick={() => setActiveId(item.id)}
            style={{
              flexGrow: isActive ? expandRatio : restShare,
              flexBasis: "0%",
              flexShrink: 1,
              transition: `flex-grow ${dur}ms cubic-bezier(.32,.04,.16,1)`,
            }}
            className="group relative h-full min-w-0 overflow-hidden border-0 p-0 cursor-pointer bg-[#111112] text-[#F6F5F0] text-left"
          >
            {/* Full-bleed architectural/book plate with subtle zoom on expand */}
            <div
              className="absolute inset-0 "
              style={{
                transition: `transform ${dur}ms cubic-bezier(.32,.04,.16,1), opacity ${dur * 0.7}ms ease-out`,
                transform: isActive ? "scale(1)" : "scale(1.065)",
                opacity: isActive ? 1 : 0.88,
              }}
            >
              {"photo" in item && item.photo && (
                <img
                  src={
                    "/plates/" +
                    { facade: "museum", station: "tower", bridge: "home" }[
                      item.photo
                    ] +
                    ".jpg"
                  }
                  alt=""
                  className="w-full h-full object-cover"
                />
              )}
              {"book" in item && item.book && (
                <BookCoverArtwork variant={item.book} />
              )}
            </div>

            {/* Subtle legibility gradient only on bottom edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: isActive
                  ? "linear-gradient(to top, rgba(12,12,13,0.92) 0%, rgba(12,12,13,0.55) 38%, rgba(12,12,13,0.08) 70%, transparent 100%)"
                  : "linear-gradient(transparent,#0008)",
              }}
            />

            {/* Content */}
            <div className="relative h-full p-4 flex flex-col justify-between">
              <span
                className={`text-[11px] font-mono-tabular font-semibold ${
                  isActive ? "text-white drop-shadow-md" : "text-[#F6F5F0]/80"
                }`}
              >
                {item.code}
              </span>

              {isActive ? (
                <div
                  key={`${item.id}-${lang}`}
                  className="space-y-1"
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          animation: `rm-fade-up 240ms cubic-bezier(.32,.04,.16,1) 60ms both`,
                        }
                  }
                >
                  <div className="text-[5cqw] font-semibold tracking-[-0.025em] leading-[1.15]">
                    {item.title[lang]}
                  </div>
                  <div className="text-[10.5px] font-mono-tabular text-[#D6D4CC]">
                    {item.meta}
                  </div>
                </div>
              ) : (
                <span
                  className="text-[12px] font-medium tracking-[0.08em] whitespace-nowrap self-center"
                  style={{
                    writingMode: "vertical-rl",
                    transform: lang === "en" ? "rotate(180deg)" : "none",
                  }}
                >
                  {item.short[lang]}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
