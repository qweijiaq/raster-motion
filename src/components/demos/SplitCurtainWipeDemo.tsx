"use client";
import React, { useState } from "react";

export function SplitCurtainWipeDemo({
  lang = "zh",
  sceneId = "light",
  duration = 440,
  stagger = 70,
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
    : Math.max(150, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);
  const editions = [
    { l: "#18181B", r: "#FFFFFF", ink: "#18181B", t: "INK" },
    { l: "#E0311F", r: "#18181B", ink: "#FFFFFF", t: "RED" },
    { l: "#E4E4E7", r: "#FFFFFF", ink: "#18181B", t: "PAPER" },
  ];
  const [idx, setIdx] = useState(0);
  const e = editions[idx];
  return (
    <div
      className="rm-scw"
      data-craft="split-curtain-wipe"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--scw-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-scw{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-scw[data-dark="true"],[data-theme="dark"] .rm-scw{background:#111112;color:#F4F4F5}
        .rm-scw *{box-sizing:border-box}
        .scw-card{width:62cqw;height:38cqw;border-radius:3.2cqw;overflow:hidden;display:grid;grid-template-columns:38% 62%;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.16)}
        .scw-pane{padding:3.6cqw;display:flex;flex-direction:column;justify-content:flex-end;animation:scw-wipe var(--scw-ms) var(--settle) both}
        :is(.rm-scw[data-dark="true"],[data-theme="dark"] .rm-scw) .scw-pane:last-child{background:#1F1F24!important;color:#F4F4F5!important}
        @keyframes scw-wipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
        .scw-pane strong{font-size:4.2cqw;font-weight:700;letter-spacing:-.03em}
        .scw-tabs{display:flex;gap:1cqw}
        .scw-tabs button{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2.1cqw;border-radius:99px;cursor:pointer}
        .scw-tabs button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-scw[data-dark="true"] .scw-tabs button[aria-pressed="true"],[data-theme="dark"] .rm-scw .scw-tabs button[aria-pressed="true"]{background:#E0311F;color:#FFFFFF}
        @media(prefers-reduced-motion:reduce){.rm-scw *{animation:none!important}}
      `}</style>
      <div className="scw-card" key={idx}>
        <div
          className="scw-pane"
          style={{ background: e.l, color: idx === 2 ? "#18181B" : "#FFFFFF" }}
        >
          <strong>0{idx + 1}</strong>
        </div>
        <div
          className="scw-pane"
          style={{ background: e.r, color: e.ink, animationDelay: `${stg}ms` }}
        >
          <strong>{e.t}</strong>
        </div>
      </div>
      <div
        className="scw-tabs"
        role="group"
        aria-label={lang === "zh" ? "切换配色" : "Switch palette"}
      >
        {editions.map((ed, i) => (
          <button
            key={ed.t}
            type="button"
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
          >
            {ed.t}
          </button>
        ))}
      </div>
    </div>
  );
}
