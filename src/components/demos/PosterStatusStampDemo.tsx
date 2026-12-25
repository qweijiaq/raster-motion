"use client";
import React, { useState } from "react";

export function PosterStatusStampDemo({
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
      data-craft="poster-status-stamp"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface" style={{ position: "relative" }}>
        <small>{t("展览", "Exhibition")}　04</small>
        <b className="digits">12—24</b>
        <strong>{t("负空间", "Negative space")}</strong>
        <div
          className="float"
          style={{
            right: "4cqw",
            bottom: "4cqw",
            background: "var(--signal-ink)",
            color: "var(--paper)",
            fontWeight: 650,
            padding: "1cqw 2cqw",
            borderRadius: "1cqw",
            opacity: on ? 1 : 0,
            transform: on ? "rotate(-8deg)" : "scale(1.7) rotate(-16deg)",
            transition: "opacity var(--move), transform var(--ms) var(--press)",
          }}
        >
          {t("已发布", "Live")}
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("撤回", "Recall") : t("盖章发布", "Stamp")}
      </button>
    </div>
  );
}
