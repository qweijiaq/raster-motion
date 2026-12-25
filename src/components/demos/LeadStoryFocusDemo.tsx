"use client";
import React, { useState } from "react";

export function LeadStoryFocusDemo({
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
    t("空间的尺度", "Measuring space"),
    t(
      "行与行之间的距离，决定了阅读的速度。",
      "The space between lines sets the pace.",
    ),
  ];
  const options = [t("简讯", "Brief"), t("头条", "Lead"), t("专题", "Feature")];
  return (
    <div
      data-craft="lead-story-focus"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <small>{t("排版笔记", "Type studies")}　12</small>
        <strong
          style={{
            fontSize: [4.3, 6, 7.3][n] + "cqw",
            lineHeight: 1.17,
            letterSpacing: "-.045em",
            fontWeight: [500, 600, 700][n],
            transition: "font-size var(--move)",
          }}
        >
          {rows[0]}
        </strong>
        <p className="quiet">{rows[1]}</p>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("修改标题的层级", "Change headline priority")}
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
