"use client";
import React, { useState } from "react";

export function BatchHistoryUndoDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  stagger = 35,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);
  const steps =
    lang === "zh"
      ? ["裁切", "网格", "字重", "色调"]
      : ["Crop", "Grid", "Type", "Tint"];
  const [applied, setApplied] = useState(true);
  return (
    <div
      className="rm-bhu"
      data-craft="batch-history-undo"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--bhu-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-bhu{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-bhu[data-dark="true"],[data-theme="dark"] .rm-bhu{background:#111112;color:#F4F4F5}
        .rm-bhu *{box-sizing:border-box}
        .bhu-row{display:flex;gap:1.8cqw}
        .bhu-chip{padding:1.8cqw 3cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font-size:2.84cqw;font-weight:600;transition:transform var(--bhu-ms) var(--settle),opacity var(--bhu-ms) ease,background-color var(--bhu-ms) ease}
        .rm-bhu[data-dark="true"] .bhu-chip,[data-theme="dark"] .rm-bhu .bhu-chip{background:#E0311F}
        .bhu-chip[data-on="false"]{opacity:.28;transform:translateY(1.4cqw) scale(.92);background:rgba(128,128,128,.2);color:inherit}
        .bhu-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.8cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-bhu *{transition:none!important}}
      `}</style>
      <div className="bhu-row">
        {steps.map((s, i) => (
          <span
            key={s}
            className="bhu-chip"
            data-on={applied}
            style={{
              transitionDelay: `${(applied ? i : steps.length - 1 - i) * stg}ms`,
            }}
          >
            {s}
          </span>
        ))}
      </div>
      <button
        type="button"
        className="bhu-btn"
        onClick={() => setApplied((v) => !v)}
      >
        {applied
          ? lang === "zh"
            ? "整组撤销"
            : "Undo Batch"
          : lang === "zh"
            ? "整组重做"
            : "Redo Batch"}
      </button>
    </div>
  );
}
