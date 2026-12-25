"use client";
import React, { useState } from "react";

export function IntakeQueueLineDemo({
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

  const rows = [
    t("访谈记录", "Interview"),
    t("字体清单", "Type list"),
    t("校样", "Proof"),
  ];
  return (
    <div
      data-craft="intake-queue-line"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="intake-queue-line"] .slots{position:relative;height:29cqw}[data-craft="intake-queue-line"] .slots .row{position:absolute;inset:0 0 auto;padding:2cqw 3cqw;transition:transform var(--move),opacity var(--move)}'
        }
      </style>
      <section>
        <div className="row">
          <strong>{t("待处理", "Inbox")}</strong>
          <small>{3 - n} / 3</small>
        </div>
        <div className="slots">
          {rows.map((x, i) => (
            <div
              className="surface row"
              aria-hidden={i < n}
              key={x}
              style={{
                opacity: i < n ? 0 : 1,
                transform:
                  "translate(" +
                  (i < n ? "50" : "0") +
                  "cqw," +
                  (i - n) * 10 +
                  "cqw)",
              }}
            >
              {x}
              <small>0{i + 1}</small>
            </div>
          ))}
          {n === 3 && (
            <p className="center appear">{t("已全部收入", "All filed")}</p>
          )}
        </div>
      </section>
      <button
        className="action"
        type="button"
        onClick={() => setN((n + 1) % 4)}
      >
        {n === 3 ? t("重新排队", "Reset") : t("收入下一项", "File next")}
      </button>
    </div>
  );
}
