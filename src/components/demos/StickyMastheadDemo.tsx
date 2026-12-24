"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/preferences";

export interface StickyMastheadDemoProps {
  lang: Lang;
  sceneId: string;
  scrollDistance: number;
  collapsedHeight: number;
  reducedMotion?: boolean;
  externalProgress?: number | null;
  resetSignal?: number;
  onProgressChange?: (progress: number) => void;
  compact?: boolean;
}

const MASTHEAD_COPY = {
  "single-line": {
    en: {
      shortName: "FORMA",
      fullTitle: "FORMA REVIEW",
      issue: "NO. 042 · AUTUMN",
      paragraphs: [
        "At the edge of the print shop, a stack of blue proofs catches the morning light.",
        "From a distance the lines seem to ripple. Up close, you can see the ink feather into the paper.",
        "The printer turns one sheet over and starts again.",
      ],
    },
    zh: {
      shortName: "形刊",
      fullTitle: "形刊 · FORMA",
      issue: "第 042 期 · 秋刊",
      paragraphs: [
        "印刷厂靠窗的桌边，摞着一沓蓝色的样张。",
        "远看像一排排起伏的波浪。把纸举到眼前，才看见墨水沿着纤维慢慢洇开。",
        "师傅翻过一张纸，又试了一遍。",
      ],
    },
  },
  "long-title": {
    en: {
      shortName: "MONOGRAPH",
      fullTitle: "How Swiss Railway Timetables Shaped Digital Typography",
      issue: "ESSAY · 12 MIN",
      paragraphs: [
        "Once collapsed, a two-line headline swaps cleanly to its short publication label while the full original title remains intact in the article body.",
        "This avoids tiny cramped text inside a 56 px navigation bar without losing reading context midway down the page.",
        "Under reduced motion, display the compact fixed bar from the very beginning.",
      ],
    },
    zh: {
      shortName: "设计专论",
      fullTitle: "瑞士铁路时刻表如何塑造了现代数字排版秩序",
      issue: "长文 · 12 分钟阅读",
      paragraphs: [
        "两行长标题收起后，顶栏切换为清晰的短刊名「设计专论」，而正文首部依然完整保留原文长标题。",
        "避免把长标题强行缩成难以辨认的小字塞进顶栏，并保留中途阅读的完整上下文。",
        "开启「减少动态效果」时，直接采用固定高度的简洁刊头。",
      ],
    },
  },
};

export function StickyMastheadDemo({
  lang,
  sceneId,
  scrollDistance,
  collapsedHeight,
  reducedMotion = false,
  externalProgress = null,
  resetSignal = 0,
  onProgressChange,
  compact = false,
}: StickyMastheadDemoProps) {
  const copy = (
    sceneId === "long-title"
      ? MASTHEAD_COPY["long-title"]
      : MASTHEAD_COPY["single-line"]
  )[lang];
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  const emit = useCallback(
    (v: number) => {
      const c = Math.min(1, Math.max(0, v));
      setProgress(c);
      onProgressChange?.(c);
    },
    [onProgressChange],
  );

  const onScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    emit(reducedMotion ? 1 : el.scrollTop / scrollDistance);
  }, [scrollDistance, reducedMotion, emit]);

  useEffect(() => {
    if (externalProgress === null) return;
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = externalProgress * scrollDistance;
    emit(reducedMotion ? 1 : externalProgress);
  }, [externalProgress, scrollDistance, reducedMotion, emit]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = 0;
    emit(reducedMotion ? 1 : 0);
  }, [resetSignal, sceneId, reducedMotion, emit]);

  const p = reducedMotion ? 1 : progress;
  const isLong = sceneId === "long-title";
  const mix = Math.min(1, Math.max(0, (p - 0.15) / 0.45));
  const barOpacity = mix * mix * (3 - 2 * mix);

  return (
    <div className="relative w-full h-full bg-[var(--bg-surface)] text-[var(--ink-primary)] overflow-hidden">
      <div
        ref={scrollRef}
        tabIndex={0}
        aria-label={copy.fullTitle}
        onScroll={onScroll}
        className="w-full h-full overflow-y-auto rm-scroll magazine"
      >
        <div
          className="sticky top-0 z-10 w-full flex items-center justify-between px-6 sm:px-8 bg-[var(--bg-surface)]/95 backdrop-blur-[6px]"
          style={{
            height: `${collapsedHeight}px`,
          }}
        >
          <span
            className="text-[13.5px] font-semibold tracking-[-0.015em] flex items-center gap-2"
            style={{
              opacity: reducedMotion ? 1 : barOpacity,
              transform: reducedMotion
                ? "none"
                : `translateY(${(1 - barOpacity) * 5}px)`,
            }}
          >
            <span className="inline-block w-1.5 h-1.5 bg-[var(--accent-swiss)]" />
            {copy.shortName}
          </span>
          <span className="text-[11px] font-mono-tabular text-[var(--ink-secondary)]">
            {String(Math.round(p * 100)).padStart(3, "0")}%
          </span>
        </div>

        <div
          className="px-[6cqw] pb-24"
          style={{ minHeight: `calc(100% + ${scrollDistance}px)` }}
        >
          <div className="text-[10.5px] font-mono-tabular tracking-[0.06em] text-[var(--ink-muted)] mb-2">
            {copy.issue}
          </div>
          <h3
            className={`m-0 font-semibold tracking-[-0.03em] origin-top-left mb-5 ${
              isLong
                ? "text-[22px] sm:text-[26px] leading-[1.22]"
                : "text-[30px] sm:text-[40px] leading-[1.06]"
            }`}
            style={{
              transform:
                reducedMotion || isLong
                  ? "none"
                  : `scale(${(1 - p * 0.34).toFixed(4)})`,
              opacity: reducedMotion ? 1 : Math.max(0.35, 1 - p * 0.6),
            }}
          >
            {copy.fullTitle}
          </h3>
          <svg viewBox="0 0 460 266" aria-hidden className="w-full mb-6">
            <rect width="460" height="266" fill="#242cba" />
            {Array.from({ length: 16 }, (_, i) => (
              <path
                key={i}
                stroke="#f5f2e7"
                fill="none"
                strokeWidth="8"
                d={`M-10 ${i * 14 + 52} C100 ${i * 14 - 260} 255 ${i * 14 + 296} 470 ${i * 14 - 60}`}
              />
            ))}
          </svg>
          <div className="space-y-4 text-[13.5px] leading-[1.72] text-[var(--ink-secondary)] max-w-[48ch]">
            {copy.paragraphs.map((para, i) => (
              <p key={i} className="m-0">
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gentle fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--bg-surface)] to-transparent"
      />
    </div>
  );
}
