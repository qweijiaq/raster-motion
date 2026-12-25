"use client";
import React, { useState } from "react";

export function TypeHistoryUndoDemo({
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
  const [n, setN] = useState(2);

  const values = ["24", "40", "64"];
  const value = values[n];
  const options = [t("前两次", "−2"), t("上一次", "−1"), t("最新", "Latest")];
  return (
    <div
      data-craft="type-history-undo"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="row">
        <strong
          style={{
            fontSize: Number(value) / 3 + "cqw",
            transition: "font-size var(--move)",
          }}
        >
          Aa
        </strong>
        <small>{value} pt</small>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("撤回两次字号修改", "Step backward through edits")}
        style={
          { "--count": options.length, "--index": n } as React.CSSProperties
        }
      >
        <i aria-hidden />
        {options.map((v, i) => (
          <button
            type="button"
            key={v}
            aria-pressed={n === i}
            onClick={() => setN(i)}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
