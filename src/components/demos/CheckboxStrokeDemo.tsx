"use client";
import React, { useState } from "react";

export function CheckboxStrokeDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
  thickness = 2,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  thickness?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const tasks =
    lang === "zh"
      ? ["对齐网格基线", "校验暗色对比度", "检查减少动效"]
      : ["Align grid baseline", "Verify dark contrast", "Check reduced motion"];

  const [checked, setChecked] = useState<boolean[]>([true, false, false]);
  const doneCount = checked.filter(Boolean).length;

  return (
    <div
      className="rm-cbs"
      data-craft="checkbox-stroke"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--cbs-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-cbs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-cbs[data-dark="true"],[data-theme="dark"] .rm-cbs{background:#111112;color:#F4F4F5}
        .rm-cbs *{box-sizing:border-box}
        .cbs-card{width:60cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:var(--lift-shadow);display:flex;flex-direction:column;gap:2.6cqw}
        .rm-cbs[data-dark="true"] .cbs-card,[data-theme="dark"] .rm-cbs .cbs-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .cbs-top{display:flex;justify-content:space-between;align-items:baseline;font-size:2.8cqw}
        .cbs-top strong{font-weight:640;font-size:3.21cqw}
        .cbs-top span{opacity:.68;font-weight:560}
        .cbs-bar{height:.8cqw;border-radius:99px;background:rgba(128,128,128,.12);overflow:hidden}
        .cbs-bar i{display:block;height:100%;background:#E0311F;border-radius:99px;transition:width var(--cbs-ms) var(--settle)}
        .cbs-list{display:flex;flex-direction:column;gap:1.2cqw}
        .cbs-row{appearance:none;border:0;background:transparent;color:inherit;font:inherit;padding:1.6cqw .4cqw;display:flex;align-items:center;gap:2.4cqw;cursor:pointer;text-align:left}
        .cbs-box{width:4.6cqw;height:4.6cqw;border-radius:1.3cqw;border:1.8px solid rgba(128,128,128,.35);display:grid;place-items:center;flex:none;transition:background-color 180ms ease,border-color 180ms ease,transform 140ms ease}
        .cbs-row[aria-checked="true"] .cbs-box{background:#18181B;border-color:#18181B;color:#FFFFFF}
        .rm-cbs[data-dark="true"] .cbs-row[aria-checked="true"] .cbs-box,[data-theme="dark"] .rm-cbs .cbs-row[aria-checked="true"] .cbs-box{background:#E0311F;border-color:#E0311F}
        .cbs-row:active .cbs-box{transform:scale(.9)}
        .cbs-label{font-size:3.09cqw;font-weight:560;transition:opacity 200ms ease}
        .cbs-row[aria-checked="true"] .cbs-label{opacity:.42;text-decoration:line-through}
        .cbs-path{transition:stroke-dashoffset var(--cbs-ms) var(--settle)}
        @media(prefers-reduced-motion:reduce){.rm-cbs *{transition:none!important}}
      `}</style>

      <div className="cbs-card">
        <div className="cbs-top">
          <strong>{lang === "zh" ? "验收清单" : "Review List"}</strong>
          <span>
            {doneCount}/{tasks.length}
          </span>
        </div>
        <div className="cbs-bar">
          <i style={{ width: `${(doneCount / tasks.length) * 100}%` }} />
        </div>
        <div className="cbs-list">
          {tasks.map((t, i) => (
            <button
              key={t}
              type="button"
              role="checkbox"
              aria-checked={checked[i]}
              className="cbs-row"
              onClick={() =>
                setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
              }
            >
              <span className="cbs-box" aria-hidden>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={thickness}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    className="cbs-path"
                    d="M2.6 7.4l2.9 2.9 6-6.5"
                    pathLength={1}
                    strokeDasharray="1 1"
                    strokeDashoffset={checked[i] ? 0 : 1}
                  />
                </svg>
              </span>
              <span className="cbs-label">{t}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
