"use client";
import React, { useState } from "react";

export function SortExitGlideDemo({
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
  const rows = [
    t("✓　整理色板", "✓　Palette"),
    t("　　测试窄屏", "Test mobile"),
    t("✓　检查键盘", "✓　Keyboard"),
  ];
  return (
    <div
      data-craft="sort-exit-glide"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="sort-exit-glide"] .line{padding-block:1.65cqw;color:var(--sub);transition:opacity var(--move),transform var(--move)}'
        }
      </style>
      <section className="surface">
        <button
          type="button"
          aria-label={t("隐藏已完成的任务", "Hide completed tasks")}
          aria-expanded={on}
          className="row"
          style={{ background: "transparent", padding: 0 }}
          onClick={() => setN(1 - n)}
        >
          <strong>{t("待办清单", "Tasks")}</strong>
          <span className="accent" style={{ fontSize: "4.8cqw" }}>
            {on ? "↺" : "→"}
          </span>
        </button>
        <div>
          {rows.map((v, i) => {
            const visible = !on || i === 1;
            return (
              <div
                key={i}
                className="fold"
                data-show={visible}
                aria-hidden={!visible}
              >
                <div>
                  <div className="line">{v}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
