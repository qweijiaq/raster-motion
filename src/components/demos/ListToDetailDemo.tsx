"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { BookCoverArtwork } from "@/assets/editorial-art";
import type { Lang } from "@/lib/preferences";

export interface ListToDetailDemoProps {
  lang: Lang;
  sceneId: string;
  duration: number;
  contentDelay: number;
  speedScale?: number;
  reducedMotion?: boolean;
  compact?: boolean;
}

function PhotoArtwork({
  variant,
}: {
  variant: "facade" | "station" | "bridge";
}) {
  return (
    <img
      src={
        "/plates/" +
        { facade: "lake", station: "glacier", bridge: "valley" }[variant] +
        ".jpg"
      }
      alt=""
      className="w-full h-full object-cover"
    />
  );
}
interface CatalogEntry {
  id: string;
  code: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  description: Record<Lang, string>;
  year: string;
  photoVariant?: "facade" | "station" | "bridge";
  bookVariant?: "grid" | "type" | "color";
}

const PHOTO_ITEMS: CatalogEntry[] = [
  {
    id: "facade",
    code: "P-01",
    title: { en: "Stillwater", zh: "静水" },
    subtitle: { en: "Lake · 2023", zh: "湖面 · 2023" },
    description: {
      en: "A wooden dock on the edge of the lake.",
      zh: "云还没散，木屋倒映在湖里。",
    },
    year: "2023",
    photoVariant: "facade",
  },
  {
    id: "station",
    code: "P-02",
    title: { en: "Last Light", zh: "日落" },
    subtitle: { en: "Sunset · 2024", zh: "暮色 · 2024" },
    description: {
      en: "A strip of sunlight catches the ridge.",
      zh: "最后一缕阳光落在山脊上。",
    },
    year: "2024",
    photoVariant: "station",
  },
  {
    id: "bridge",
    code: "P-03",
    title: { en: "The Valley", zh: "山谷" },
    subtitle: { en: "Forest · 2022", zh: "森林 · 2022" },
    description: {
      en: "The valley opens beyond the pines.",
      zh: "穿过松林，眼前是开阔的山谷。",
    },
    year: "2022",
    photoVariant: "bridge",
  },
];

const BOOK_ITEMS: CatalogEntry[] = [
  {
    id: "grid",
    code: "B-01",
    title: { en: "Grid Systems", zh: "网格系统手册" },
    subtitle: { en: "Manual · 176 pp", zh: "方法论 · 176 页" },
    description: {
      en: "Practical rules for organizing columns, margins, and typography across print and screen.",
      zh: "系统讲解分栏、页边距与排版秩序在印刷与屏幕中的组织方法。",
    },
    year: "1981",
    bookVariant: "grid",
  },
  {
    id: "type",
    code: "B-02",
    title: { en: "New Typography", zh: "新排版主义" },
    subtitle: { en: "Monograph · 240 pp", zh: "专著 · 240 页" },
    description: {
      en: "Why asymmetry, clear hierarchy, and unadorned letterforms improve reading speed.",
      zh: "阐明非对称构图、明确层级与克制字形如何提升阅读效率。",
    },
    year: "1928",
    bookVariant: "type",
  },
  {
    id: "color",
    code: "B-03",
    title: { en: "Signal & Contrast", zh: "信号色与对比度" },
    subtitle: { en: "Reference · 128 pp", zh: "参考手册 · 128 页" },
    description: {
      en: "Restrained use of a single accent color backed by measurable legibility checks.",
      zh: "以可量化的可读性指标为基础，克制使用单一功能强调色。",
    },
    year: "2024",
    bookVariant: "color",
  },
];

function runNativeFlip(
  fromRect: DOMRect | null,
  targetEl: HTMLElement | null,
  durationMs: number,
  reducedMotion: boolean,
): Animation | null {
  if (reducedMotion || !fromRect || !targetEl || !targetEl.animate) {
    return null;
  }
  const toRect = targetEl.getBoundingClientRect();
  if (!toRect.width || !toRect.height) return null;

  const dx = fromRect.left - toRect.left;
  const dy = fromRect.top - toRect.top;
  const sx = fromRect.width / toRect.width;
  const sy = fromRect.height / toRect.height;

  return targetEl.animate(
    [
      {
        transformOrigin: "top left",
        transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
      },
      {
        transformOrigin: "top left",
        transform: "translate(0px, 0px) scale(1, 1)",
      },
    ],
    {
      duration: durationMs,
      easing: "cubic-bezier(.28,.06,.16,1)",
      fill: "none",
    },
  );
}

/**
 * Bidirectional shared-element FLIP using zero-dependency native Web Animations API.
 */
export function ListToDetailDemo({
  lang,
  sceneId,
  duration,
  contentDelay,
  speedScale = 1,
  reducedMotion = false,
  compact = false,
}: ListToDetailDemoProps) {
  const isBooks = sceneId === "books";
  const items = isBooks ? BOOK_ITEMS : PHOTO_ITEMS;

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const flipRectRef = useRef<DOMRect | null>(null);
  const returningIdRef = useRef<string | null>(null);
  const lastIdRef = useRef<string | null>(null);
  const activeAnimRef = useRef<Animation | null>(null);

  const detailCoverRef = useRef<HTMLDivElement>(null);
  const detailHeadingRef = useRef<HTMLHeadingElement>(null);
  const thumbRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const selectedItem = items.find((i) => i.id === selectedId) ?? null;
  const effectiveDurationMs = Math.round(duration / speedScale);
  const effectiveDelayMs = Math.round(contentDelay / speedScale);

  const openItem = (id: string) => {
    const thumb = thumbRefs.current[id];
    flipRectRef.current = thumb ? thumb.getBoundingClientRect() : null;
    returningIdRef.current = null;
    lastIdRef.current = id;
    activeAnimRef.current?.cancel();
    setSelectedId(id);
  };

  const closeDetail = () => {
    const cover = detailCoverRef.current;
    flipRectRef.current = cover ? cover.getBoundingClientRect() : null;
    returningIdRef.current = lastIdRef.current;
    activeAnimRef.current?.cancel();
    setSelectedId(null);
  };

  useLayoutEffect(() => {
    if (selectedItem) {
      detailHeadingRef.current?.focus({ preventScroll: true });
      const fromRect = flipRectRef.current;
      flipRectRef.current = null;
      activeAnimRef.current = runNativeFlip(
        fromRect,
        detailCoverRef.current,
        effectiveDurationMs,
        reducedMotion,
      );
      return () => {
        activeAnimRef.current?.cancel();
      };
    }

    const retId = returningIdRef.current;
    if (retId) {
      const fromRect = flipRectRef.current;
      flipRectRef.current = null;
      returningIdRef.current = null;
      activeAnimRef.current = runNativeFlip(
        fromRect,
        thumbRefs.current[retId] ?? null,
        effectiveDurationMs,
        reducedMotion,
      );
      requestAnimationFrame(() => {
        triggerRefs.current[retId]?.focus();
      });
    }
  }, [selectedItem, effectiveDurationMs, reducedMotion]);

  return (
    <div
      className={`relative album w-full h-full flex flex-col justify-center bg-[var(--bg-stage)] text-[var(--ink-primary)] overflow-hidden ${
        compact ? "p-4 sm:p-5" : "p-6 sm:p-8"
      }`}
    >
      {!selectedItem ? (
        <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">
          {items.map((item) => (
            <button
              key={item.id}
              ref={(el) => {
                triggerRefs.current[item.id] = el;
              }}
              type="button"
              onClick={() => openItem(item.id)}
              className="group text-left bg-transparent border-0 p-0 cursor-pointer flex flex-col gap-2.5 focus-visible:outline-2"
            >
              <div
                ref={(el) => {
                  thumbRefs.current[item.id] = el;
                }}
                className={`w-full overflow-hidden bg-[var(--bg-surface)] transition-colors duration-[180ms] will-change-transform ${
                  isBooks ? "aspect-[3/4]" : "aspect-[3/4]"
                }`}
              >
                {item.photoVariant && (
                  <PhotoArtwork variant={item.photoVariant} />
                )}
                {item.bookVariant && (
                  <BookCoverArtwork variant={item.bookVariant} />
                )}
              </div>

              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center justify-between text-[10px] font-mono-tabular text-[var(--ink-secondary)]">
                  <span>{item.code}</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-[150ms] text-[var(--ink-primary)]">
                    →
                  </span>
                </div>
                <div className="text-[12.5px] sm:text-[13px] font-semibold leading-[1.3] truncate">
                  {item.title[lang]}
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="w-full h-full flex flex-col justify-between gap-3 bg-[var(--bg-surface)] p-3 overflow-auto">
          <div className="flex items-center justify-between gap-3 shrink-0">
            <button
              type="button"
              onClick={closeDetail}
              className="inline-flex items-center gap-1.5 h-7 px-2.5 text-[12px] font-medium rounded-[var(--radius-control)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:text-[var(--ink-secondary)] cursor-pointer transition-colors duration-[140ms]"
            >
              <span aria-hidden="true">←</span>
              <span>{lang === "zh" ? "返回" : "Back"}</span>
            </button>
            <span className="text-[10.5px] font-mono-tabular text-[var(--ink-secondary)]">
              {selectedItem.code} · {selectedItem.year}
            </span>
          </div>

          <div
            className={`grid gap-4 sm:gap-5 items-center flex-1 min-h-0 ${
              isBooks
                ? "grid-cols-[110px_1fr] sm:grid-cols-[148px_1fr]"
                : "grid-cols-[1.15fr_1fr]"
            }`}
          >
            <div
              ref={detailCoverRef}
              className={`w-full max-h-full overflow-hidden will-change-transform ${
                isBooks ? "aspect-[3/4]" : "aspect-[3/4]"
              }`}
            >
              {selectedItem.photoVariant && (
                <PhotoArtwork variant={selectedItem.photoVariant} />
              )}
              {selectedItem.bookVariant && (
                <BookCoverArtwork variant={selectedItem.bookVariant} />
              )}
            </div>

            <div
              key={selectedItem.id}
              className="space-y-2 min-w-0"
              style={
                reducedMotion
                  ? undefined
                  : {
                      animation: `rm-fade-up ${Math.round(
                        240 / speedScale,
                      )}ms cubic-bezier(.28,.06,.16,1) ${effectiveDelayMs}ms both`,
                    }
              }
            >
              <div className="text-[10.5px] font-mono-tabular tracking-[0.06em] text-[var(--accent-swiss)]">
                {selectedItem.subtitle[lang]}
              </div>
              <h3
                ref={detailHeadingRef}
                tabIndex={-1}
                className="m-0 text-[18px] sm:text-[21px] font-semibold tracking-[-0.025em] leading-[1.2] outline-none"
              >
                {selectedItem.title[lang]}
              </h3>
              <p className="m-0 text-[12.5px] sm:text-[13px] leading-[1.58] text-[var(--ink-secondary)]">
                {selectedItem.description[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
