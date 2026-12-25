"use client";
import React, { useState } from "react";

export function SearchHitMarksDemo({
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
    t("网格", "Grid"),
    t("排版", "Type"),
    t("网格与排版", "Grid and type"),
  ];
  return (
    <div
      data-craft="search-hit-marks"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <div className="row">
          <strong>
            {t("查找", "Find")}　{rows[0]}
          </strong>
          <small>{n + 1} / 3</small>
        </div>
        <p className="reader">
          {[
            t("决定尺度，", "sets scale. "),
            t("组织内容，", "guides type. "),
            t("也能被打破。", "can break."),
          ].map((x, i) => (
            <React.Fragment key={i}>
              <b
                style={{
                  color: i === n ? "var(--paper)" : "var(--ink)",
                  padding: ".1cqw .6cqw",
                  background: i === n ? "var(--ink)" : "var(--tone)",
                  transition: "background var(--move),color var(--move)",
                }}
              >
                {rows[0]}
              </b>{" "}
              {x}
            </React.Fragment>
          ))}
        </p>
      </section>
      <div className="row">
        <button type="button" onClick={() => setN((n + 2) % 3)}>
          {t("上一处", "Prev")}
        </button>
        <button
          className="action"
          type="button"
          onClick={() => setN((n + 1) % 3)}
        >
          {t("下一处", "Next")}
        </button>
      </div>
    </div>
  );
}
