"use client";
import React, { useState } from "react";

export function MarginNoteDodgeDemo({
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
  const on = n === 1;
  const rows = [t("网格", "Grid"), t("留白", "Space"), t("呼吸感", "Rhythm")];
  return (
    <div
      data-craft="margin-note-dodge"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="row">
        <p className="reader" style={{ width: "35cqw" }}>
          {t(
            "文字之间的空隙，留给眼睛短暂的休息。",
            "Space between the lines lets your eyes rest.",
          )}
        </p>
        <div className="stack">
          {rows.map((x, i) => (
            <div
              key={x}
              className="surface"
              style={{
                padding: "1.6cqw 3cqw",
                transform: "translateY(" + (on ? (i - 1) * 5 : 0) + "cqw)",
                transition: "transform var(--move)",
              }}
            >
              {x}
              {i === 1 && (
                <div className="fold" data-show={on} inert={!on}>
                  <div>
                    <small>+ 8 px</small>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("收起", "Collapse") : t("展开批注", "Expand")}
      </button>
    </div>
  );
}
