"use client";
import React, { useState } from "react";

export function RefreshProofStampDemo({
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
  const original = "Grid 12";
  const [text, setText] = useState(original);
  return (
    <div
      data-craft="refresh-proof-stamp"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <div className="row">
          <strong>grid.txt</strong>
          <small>{text.length} B</small>
        </div>
        <div className="row">
          <code>{text}</code>
          <button
            className="link"
            type="button"
            onClick={() => {
              setText(text === original ? "Grid 18" : "Grid 12");
              setN(0);
            }}
          >
            {t("改动", "Edit")}
          </button>
        </div>
        <div className="row">
          <span key={n} role="status" className="appear">
            {n === 0
              ? t("原文", "Source") + " · " + original
              : on
                ? t("内容一致", "Match")
                : t("内容有变化", "Changed")}
          </span>
          <button
            type="button"
            className="action"
            onClick={() => setN(text === original ? 1 : 2)}
          >
            {t("核对", "Check")}
          </button>
        </div>
      </section>
    </div>
  );
}
