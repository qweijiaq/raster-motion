"use client";
import React, { useState } from "react";

export function EvidenceSplitViewDemo({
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

  const options = [t("支持", "For"), t("对照", "Both"), t("反对", "Against")];
  return (
    <div
      data-craft="evidence-split-view"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="evidence-split-view"] strong{transition:opacity var(--move)}'
        }
      </style>
      <section className="surface">
        <div className="row">
          <b>{t("支持", "For")}</b>
          <span>{t("反对", "Against")}</span>
        </div>
        <div className="row">
          <strong className="digits" style={{ opacity: n === 2 ? 0.18 : 1 }}>
            3
          </strong>
          <strong className="digits" style={{ opacity: n === 0 ? 0.18 : 1 }}>
            2
          </strong>
        </div>
        <div className="track" style={{ background: "#dc5943" }}>
          <i style={{ transform: "scaleX(" + [1, 0.6, 0][n] + ")" }} />
        </div>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("把正反论据放在一起看", "Compare both sides")}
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
