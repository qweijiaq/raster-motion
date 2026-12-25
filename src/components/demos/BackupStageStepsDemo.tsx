"use client";
import React, { useState } from "react";

export function BackupStageStepsDemo({
  lang = "zh",
  sceneId = "light",
  duration = 400,
  stagger = 40,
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
  const stages =
    lang === "zh" ? ["扫描", "打包", "云端"] : ["Scan", "Pack", "Cloud"];
  const [step, setStep] = useState(1);
  return (
    <div
      className="rm-bss"
      data-craft="backup-stage-steps"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--bss-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-bss{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-bss[data-dark="true"],[data-theme="dark"] .rm-bss{background:#111112;color:#F4F4F5}
        .rm-bss *{box-sizing:border-box}
        .bss-track{position:relative;display:flex;justify-content:space-between;width:54cqw}
        .bss-line{position:absolute;left:2.4cqw;right:2.4cqw;top:2.4cqw;height:2px;background:rgba(128,128,128,.2)}
        .bss-fill{height:100%;background:#E0311F;transition:width var(--bss-ms) var(--settle)}
        .bss-node{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:1.2cqw;font-size:2.64cqw;font-weight:580}
        .bss-dot{width:4.8cqw;height:4.8cqw;border-radius:50%;background:#FFFFFF;border:2px solid rgba(128,128,128,.28);transition:all var(--bss-ms) cubic-bezier(.34,1.35,.64,1)}
        .rm-bss[data-dark="true"] .bss-dot,[data-theme="dark"] .rm-bss .bss-dot{background:#1E1E20}
        .bss-node[data-on="true"] .bss-dot{background:#E0311F;border-color:#E0311F;transform:scale(1.1)}
        .bss-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.6cqw;border-radius:99px;cursor:pointer}
        .rm-bss[data-dark="true"] .bss-btn,[data-theme="dark"] .rm-bss .bss-btn{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-bss *{transition:none!important}}
      `}</style>
      <div className="bss-track">
        <div className="bss-line">
          <div className="bss-fill" style={{ width: `${(step / 2) * 100}%` }} />
        </div>
        {stages.map((s, i) => (
          <div
            key={s}
            className="bss-node"
            data-on={i <= step}
            style={{ transitionDelay: `${i * stg}ms` }}
          >
            <i className="bss-dot" />
            <span>{s}</span>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="bss-btn"
        onClick={() => setStep((v) => (v + 1) % 3)}
      >
        {lang === "zh" ? "下一步" : "Next Stage"}
      </button>
    </div>
  );
}
