"use client";
import React, { useState } from "react";

export function ProofFocusDimDemo({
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
  const [n, setN] = useState(1);

  const rows = [
    t("风从北面来。", "A wind from the north."),
    t("窗帘动了一下。", "A curtain stirs."),
    t("屋子里又静了。", "The room falls silent."),
  ];
  const options = [
    t("第一句", "First"),
    t("第二句", "Second"),
    t("第三句", "Third"),
  ];
  return (
    <div
      data-craft="proof-focus-dim"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        {rows.map((x, i) => (
          <p
            key={x}
            className="reader"
            style={{
              color: i === n ? "var(--ink)" : "var(--sub)",
              transform: "translateX(" + (i === n ? 2 : 0) + "cqw)",
              fontWeight: i === n ? 600 : 400,
              transition: "color var(--move),transform var(--move)",
            }}
          >
            {x}
          </p>
        ))}
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("在句子间移动焦点", "Move between sentences")}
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
