"use client";
import React, { useState } from "react";

export function DateHoverPreviewDemo({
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
  const [n, setN] = useState(1);

  const [hover, peek] = useState<number | null>(null);
  const options = [t("周一", "Mon"), t("周三", "Wed"), t("周五", "Fri")];
  return (
    <div
      data-craft="date-hover-preview"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="center">
        <small>2026　/　12</small>
        <strong className="digits appear" key={hover ?? n}>
          {[14, 16, 18][hover ?? n]}
        </strong>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("悬停试选日期，点按确认", "Hover a date before choosing")}
        style={
          { "--count": options.length, "--index": n } as React.CSSProperties
        }
      >
        <i aria-hidden />
        {options.map((v, i) => (
          <button
            type="button"
            key={v}
            aria-pressed={n === i}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") peek(i);
            }}
            onPointerLeave={() => peek(null)}
            onClick={() => setN(i)}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
