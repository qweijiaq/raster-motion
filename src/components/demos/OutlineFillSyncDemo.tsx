"use client";
import React, { useState } from "react";

export function OutlineFillSyncDemo({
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

  const options = [t("开篇", "Intro"), t("主体", "Body"), t("收尾", "End")];
  return (
    <div
      data-craft="outline-fill-sync"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        {options.map((x, i) => (
          <div className="row" key={x}>
            <span style={{ color: i > n ? "var(--sub)" : "var(--ink)" }}>
              0{i + 1}　{x}
            </span>
            <div style={{ width: "28cqw" }}>
              <div className="track">
                <i style={{ transform: "scaleX(" + (i <= n ? 1 : 0) + ")" }} />
              </div>
            </div>
          </div>
        ))}
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("调整大纲进度", "Set outline progress")}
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
