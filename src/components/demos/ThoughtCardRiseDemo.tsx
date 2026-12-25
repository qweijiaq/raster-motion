"use client";
import React, { useState } from "react";

export function ThoughtCardRiseDemo({
  lang = "zh",
  sceneId = "light",
  duration = 465,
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
      data-craft="thought-card-rise"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section>
        <div
          className="surface reader"
          style={{
            transform: on ? "translateY(3cqw) scale(.75)" : "none",
            transition: "transform var(--move)",
          }}
        >
          {t("试一试更短的标题。", "Try a shorter title.")}
        </div>
        <strong
          className="center"
          style={{ opacity: n, transition: "opacity var(--move)" }}
        >
          {t("今日灵感　01", "Inbox　01")}
        </strong>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("撤回", "Undo") : t("收下", "Save")}
      </button>
    </div>
  );
}
