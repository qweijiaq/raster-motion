"use client";
import React, { useState } from "react";

export function ParallelDraftSwapDemo({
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
      data-craft="parallel-draft-swap"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface" style={{ overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            gap: "10cqw",
            transform: on ? "translateX(calc(-100% - 10cqw))" : "none",
            transition: "transform var(--move)",
          }}
        >
          <div className="reader" aria-hidden={on} style={{ flex: "0 0 100%" }}>
            {t("用键盘也能完成。", "Works by keyboard.")}
          </div>
          <div
            className="reader"
            aria-hidden={!on}
            style={{ flex: "0 0 100%" }}
          >
            {t(
              "按回车确认，按 Esc 取消。",
              "Press Enter to accept or Esc to cancel.",
            )}
          </div>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("查看 A 稿", "Draft A") : t("查看 B 稿", "Draft B")}
      </button>
    </div>
  );
}
