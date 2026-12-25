"use client";
import React, { useState } from "react";

export function ImpactConfirmCardDemo({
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
      data-craft="impact-confirm-card"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <div className="row">
          <strong>{t("图标圆角", "Icon radius")}</strong>
          <span>{on ? 8 : 2} px</span>
        </div>
        <div className="row">
          {Array.from({ length: 6 }, (_, i) => (
            <i
              key={i}
              style={{
                height: "7.4cqw",
                flex: 1,
                background: "var(--ink)",
                borderRadius: on ? "50%" : "1cqw",
                transition:
                  "border-radius var(--move) " + (ms ? i * 33 : 0) + "ms",
              }}
            />
          ))}
        </div>
        <small>{t("共 6 处引用", "Used in six places")}</small>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("撤销", "Undo") : t("更新 6 项", "Update six")}
      </button>
    </div>
  );
}
