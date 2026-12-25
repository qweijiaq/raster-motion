"use client";
import React, { useState } from "react";

export function BaselineRiseDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
  stagger = 65,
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
  const [run, setRun] = useState(0);
  const lines =
    lang === "zh" ? ["秩序", "与节奏", "2026"] : ["Order", "Rhythm", "2026"];
  return (
    <div
      className="rm-br"
      data-craft="baseline-rise"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--br-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-br{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-br[data-dark="true"],[data-theme="dark"] .rm-br{background:#111112;color:#F4F4F5}
        .rm-br *{box-sizing:border-box}
        .br-stack{display:flex;flex-direction:column;align-items:flex-start;width:44cqw}
        .br-mask{overflow:hidden;line-height:1.06}
        .br-line{display:inline-flex;align-items:center;gap:1.8cqw;font-size:8.4cqw;font-weight:700;letter-spacing:-.04em;animation:br-up var(--br-ms) var(--settle) both}
        @keyframes br-up{from{transform:translateY(108%);opacity:0}to{transform:none;opacity:1}}
        .br-dot{width:2.4cqw;height:2.4cqw;border-radius:50%;background:#E0311F}
        .br-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.68cqw;font-weight:580;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-br *{animation:none!important}}
      `}</style>
      <div className="br-stack" key={run}>
        {lines.map((l, i) => (
          <div key={l} className="br-mask">
            <span
              className="br-line"
              style={{ animationDelay: `${i * stg}ms` }}
            >
              {l}
              {i === 2 && <i className="br-dot" aria-hidden />}
            </span>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="br-btn"
        onClick={() => setRun((r) => r + 1)}
      >
        {lang === "zh" ? "重播显现" : "Replay"}
      </button>
    </div>
  );
}
