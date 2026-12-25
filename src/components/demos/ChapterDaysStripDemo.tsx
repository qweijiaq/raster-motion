"use client";
import React, { useState } from "react";

export function ChapterDaysStripDemo({
  lang = "zh",
  sceneId = "light",
  duration = 280,
  overshoot = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  overshoot?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const sy = (1 + overshoot / 30).toFixed(2);
  const labels =
    lang === "zh"
      ? ["一", "二", "三", "四", "五", "六", "日"]
      : ["M", "T", "W", "T", "F", "S", "S"];
  const [done, setDone] = useState([
    true,
    true,
    true,
    false,
    true,
    false,
    false,
  ]);
  const streak = done.filter(Boolean).length;
  return (
    <div
      className="rm-cds2"
      data-craft="chapter-days-strip"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--cds2-ms": `${ms}ms`, "--cds2-sy": sy } as React.CSSProperties}
    >
      <style>{`
        .rm-cds2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.4cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-cds2[data-dark="true"],[data-theme="dark"] .rm-cds2{background:#111112;color:#F4F4F5}
        .rm-cds2 *{box-sizing:border-box}
        .cds2-row{display:flex;gap:1.8cqw;padding:2.6cqw 3.4cqw;border-radius:99px;background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11)}
        .rm-cds2[data-dark="true"] .cds2-row,[data-theme="dark"] .rm-cds2 .cds2-row{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .cds2-day{appearance:none;border:0;width:6.8cqw;height:6.8cqw;border-radius:50%;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.72cqw;font-weight:620;cursor:pointer;transition:transform var(--cds2-ms) cubic-bezier(.34,var(--cds2-sy),.64,1),background-color 180ms ease,color 180ms ease}
        .cds2-day[aria-pressed="true"]{background:#E0311F;color:#FFFFFF;transform:scale(1.1)}
        .cds2-read{font-size:2.84cqw;opacity:.6;font-weight:600}
        @media(prefers-reduced-motion:reduce){.rm-cds2 *{transition:none!important}}
      `}</style>
      <div className="cds2-row">
        {labels.map((l, i) => (
          <button
            key={i}
            type="button"
            className="cds2-day"
            aria-pressed={done[i]}
            onClick={() =>
              setDone((p) => p.map((v, idx) => (idx === i ? !v : v)))
            }
          >
            {l}
          </button>
        ))}
      </div>
      <span className="cds2-read" aria-live="polite">
        {lang === "zh"
          ? `本周打卡 ${streak} / 7 天`
          : `${streak} / 7 days complete`}
      </span>
    </div>
  );
}
