"use client";
import React, { useState } from "react";

export function SentencePairAlignDemo({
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
  const rows = ["早安", "下午好", "晚安"];
  return (
    <div
      data-craft="sentence-pair-align"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        {rows.map((x, i) => (
          <div key={x} className="row" style={{ height: "6cqw" }}>
            <b lang="zh">{x}</b>
            <span
              lang="en"
              style={{
                transform:
                  "translateY(" + (on ? 0 : [2, -1, -1][i] * 9) + "cqw)",
                transition: "transform var(--move)",
                color: on ? "var(--ink)" : "var(--sub)",
              }}
            >
              {["Good morning", "Good afternoon", "Good night"][i]}
            </span>
          </div>
        ))}
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("打散", "Shuffle") : t("对齐译文", "Align")}
      </button>
    </div>
  );
}
