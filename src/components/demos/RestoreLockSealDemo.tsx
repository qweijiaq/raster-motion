"use client";
import React, { useState } from "react";

export function RestoreLockSealDemo({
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
  const [done, setDone] = useState(false);
  return (
    <div
      data-craft="restore-lock-seal"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface row">
        <svg width="18%" viewBox="0 0 32 36" fill="currentColor" aria-hidden>
          <path
            d="M8 17V12A8 8 0 0 1 24 12V17"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            style={{
              transform: on ? "translate(4px,-2px) rotate(-17deg)" : "none",
              transformOrigin: "8px 17px",
              transition: "transform var(--move)",
            }}
          />
          <rect x="3" y="15" width="26" height="19" rx="4" />
        </svg>
        <b>#08</b>
        <button
          type="button"
          disabled={!on || done}
          onClick={() => setDone(true)}
        >
          {done ? t("已恢复", "Restored") : t("恢复", "Restore")}
        </button>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("重新锁定", "Lock") : t("解除锁定", "Unlock")}
      </button>
    </div>
  );
}
