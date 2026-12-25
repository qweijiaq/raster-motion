"use client";
import React, { useState } from "react";

export function PageSeekScrubberDemo({
  lang = "zh",
  sceneId = "light",
  duration = 370,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const [n, setN] = useState(12);

  function seek(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    setN(
      1 +
        Math.round(
          23 * Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)),
        ),
    );
  }
  return (
    <div
      data-craft="page-seek-scrubber"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="page-seek-scrubber"] [role=slider]{position:relative;cursor:ew-resize;padding-block:4cqw;touch-action:none;margin-inline:1.8cqw}[data-craft="page-seek-scrubber"] [role=slider]>i{position:absolute;top:50%;translate:-50% -50%;width:4.5cqw;height:4.5cqw;border-radius:50%;background:var(--ink);transition:left var(--move)}[data-craft="page-seek-scrubber"] [role=slider]:active i{transition:none}[data-craft="page-seek-scrubber"] [role=slider]:active>i{scale:1.15}'
        }
      </style>
      <section className="surface">
        <div className="row">
          <button
            type="button"
            aria-label={t("上一页", "Previous")}
            disabled={n === 1}
            onClick={() => setN(n - 1)}
          >
            −
          </button>
          <b className="digits">
            {n}
            <small> / 24</small>
          </b>
          <button
            type="button"
            aria-label={t("下一页", "Next")}
            disabled={n === 24}
            onClick={() => setN(n + 1)}
          >
            +
          </button>
        </div>
        <div
          role="slider"
          tabIndex={0}
          aria-label={t("页码", "Page")}
          aria-valuemin={1}
          aria-valuenow={n}
          aria-valuemax={24}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            seek(e);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) seek(e);
          }}
          onKeyDown={(e) => {
            const dest: Record<string, number> = {
              ArrowLeft: n - 1,
              ArrowDown: n - 1,
              ArrowRight: n + 1,
              ArrowUp: n + 1,
              Home: 1,
              End: 24,
              PageUp: n + 4,
              PageDown: n - 4,
            };
            if (Object.hasOwn(dest, e.key)) {
              e.preventDefault();
              setN(Math.min(24, Math.max(1, dest[e.key])));
            }
          }}
        >
          <div className="track">
            <i style={{ transform: "scaleX(" + (n - 1) / 23 + ")" }} />
          </div>
          <i style={{ left: (100 * (n - 1)) / 23 + "%" }} />
        </div>
      </section>
    </div>
  );
}
