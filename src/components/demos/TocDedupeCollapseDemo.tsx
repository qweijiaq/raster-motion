"use client";
import React, { useState } from "react";

export function TocDedupeCollapseDemo({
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
    t("网格　P.04", "Grid　P.04"),
    t("网格　P.12", "Grid　P.12"),
    t("导言　P.16", "Intro　P.16"),
  ];
  return (
    <div
      data-craft="toc-dedupe-collapse"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="toc-dedupe-collapse"] .line{padding-block:1.65cqw;color:var(--sub);transition:opacity var(--move),transform var(--move)}'
        }
      </style>
      <section className="surface">
        <button
          type="button"
          aria-label={t("合并目录中的重复条目", "Collapse duplicate entries")}
          aria-expanded={on}
          className="row"
          style={{ background: "transparent", padding: 0 }}
          onClick={() => setN(1 - n)}
        >
          <strong>{t("合并重复项", "Group duplicates")}</strong>
          <span className="accent" style={{ fontSize: "4.8cqw" }}>
            {on ? "↺" : "→"}
          </span>
        </button>
        <div>
          {rows.map((v, i) => {
            const visible = !on || i !== 1;
            return (
              <div
                key={i}
                className="fold"
                data-show={visible}
                aria-hidden={!visible}
              >
                <div>
                  <div className="line">
                    {on && i === 0 ? t("网格 × 2", "Grid × 2") : v}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
