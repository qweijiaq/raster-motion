"use client";
import React, { useState } from "react";

export function PreviewExpandTileDemo({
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

  const values = ["S", "M", "L"];
  const value = values[n];
  const options = [t("缩略", "Small"), t("半幅", "Half"), t("全幅", "Full")];
  return (
    <div
      data-craft="preview-expand-tile"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="preview-expand-tile"] .format{box-shadow:var(--lift-shadow);display:flex;align-items:end;font-weight:600;letter-spacing:-.05em;color:var(--paper);border-radius:2.3cqw;padding:3cqw;transition:width var(--move),height var(--move),font-size var(--move),background var(--move)}[data-craft="preview-expand-tile"][data-state="2"] .format{color:white}'
        }
      </style>
      <div
        className="format"
        style={{
          width: [28, 48, 66][n] + "cqw",
          height: [16, 26, 37][n] + "cqw",
          background: n === 2 ? "#c53221" : "var(--ink)",
          fontSize: [4, 6, 8][n] + "cqw",
        }}
      >
        {value}
      </div>
      <div
        className="choose"
        role="group"
        aria-label={t("将缩略图展开至全幅", "Expand a thumbnail")}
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
