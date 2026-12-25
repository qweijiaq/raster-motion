"use client";
import React, { useState } from "react";

export function StorageSplitBarDemo({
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
  const [n, setN] = useState(0);

  const values = ["64 GB", "24 GB", "12 GB"];
  const value = values[n];
  const options = [t("媒体", "Media"), t("文档", "Docs"), t("缓存", "Cache")];
  return (
    <div
      data-craft="storage-split-bar"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <div className="row">
          <strong key={n} className="digits appear">
            {value}
          </strong>
          <small>100 GB</small>
        </div>
        <div className="row">
          {[64, 24, 12].map((w, i) => (
            <i
              key={i}
              style={{
                height: "5cqw",
                flex: w,
                borderRadius: "1cqw",
                background: "var(--ink)",
                opacity: n === i ? 1 : 0.16,
                transition: "opacity var(--move)",
              }}
            />
          ))}
        </div>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("看各类文件占了多少空间", "Inspect disk usage")}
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
            onClick={() => setN(i)}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
