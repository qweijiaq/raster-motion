"use client";
import React, { useState } from "react";

export function SuggestJoinPillDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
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

  return (
    <div
      data-craft="suggest-join-pill"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <small>{t("主题", "Topics")}</small>
        <div
          style={{
            height: "18cqw",
            display: "flex",
            gap: "2cqw",
            alignItems: "start",
          }}
        >
          <b className="tag" style={{ width: "15cqw" }}>
            {t("排版", "Type")}
          </b>
          <b
            className="tag"
            style={{
              transform: on ? "none" : "translate(-17cqw,11cqw)",
              transition:
                "transform var(--move),background var(--move),color var(--move)",
              background: on ? "var(--ink)" : "var(--tone)",
              color: on ? "var(--paper)" : "var(--sub)",
            }}
          >
            {t("极简", "Calm")}
          </b>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("撤回", "Undo") : t("加入极简", "Add Calm")}
      </button>
    </div>
  );
}
