"use client";
import React, { useState } from "react";

export function OrigamiCardUnfoldDemo({
  lang = "zh",
  sceneId = "invite",
  duration = 520,
  fold = 76,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  fold?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const [step, setStep] = useState<0 | 1 | 2>(1);

  return (
    <div
      className="rm-ocu"
      data-craft="origami-card-unfold"
      data-wave=""
      data-still={reducedMotion}
      data-dark={dark ? "true" : undefined}
      style={
        {
          "--ocu-ms": ms + "ms",
          "--ocu-ang": fold + "deg",
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-ocu{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-ocu[data-dark="true"],[data-theme="dark"] .rm-ocu{background:#111112;color:#F4F4F5}
        .rm-ocu *{box-sizing:border-box}
        .ocu-grid{pointer-events:none;display:grid;grid-template-columns:1fr 1fr;width:62cqw;height:38cqw;gap:.35cqw;perspective:80cqw}
        .ocu-panel{background:#FFFFFF;border-radius:1.4cqw;border:0;padding:3.4cqw;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 1.4cqw 2.8cqw rgba(0,0,0,.08);transition:transform var(--ocu-ms) var(--settle),opacity var(--ocu-ms) ease,filter var(--ocu-ms) ease}
        .rm-ocu[data-dark="true"] .ocu-panel,[data-theme="dark"] .rm-ocu .ocu-panel{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .ocu-r{transform-origin:0% 50%}
        .ocu-r.is-shut{transform:rotateY(calc(var(--ocu-ang) * -1));opacity:.25;filter:brightness(.92)}
        .ocu-b{grid-column:1 / -1;transform-origin:50% 0%}
        .ocu-b.is-shut{transform:rotateX(var(--ocu-ang));opacity:.2;filter:brightness(.9)}
        .ocu-k{font-size:2.6cqw;color:#E0311F;font-weight:700;letter-spacing:.08em}
        .ocu-t{font-size:3.2cqw;font-weight:660;letter-spacing:-.03em}
        .ocu-s{font-size:2.7cqw;color:#71717A}
        .ocu-row{display:flex;gap:1.4cqw}
        .ocu-btn{min-height:8cqw;appearance:none;border:0;background:#FFFFFF;color:#18181B;font:inherit;font-size:2.7cqw;font-weight:600;padding:.85cqw 2.2cqw;border-radius:2.35cqw;cursor:pointer}
        .rm-ocu[data-dark="true"] .ocu-btn,[data-theme="dark"] .rm-ocu .ocu-btn{background:#27272A;color:#F4F4F5}
        .ocu-btn.is-on{background:#18181B;color:#FFFFFF;border-color:#18181B}
        .rm-ocu[data-dark="true"] .ocu-btn.is-on,[data-theme="dark"] .rm-ocu .ocu-btn.is-on{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-ocu *{transition:none!important}}
      .ocu-grid{grid-template-rows:1fr 1fr;transition:transform var(--ocu-ms) var(--settle);height:43cqw;width:68cqw}
.ocu-grid:has(.ocu-b.is-shut){transform:translateY(9cqw)}.ocu-grid:has(.ocu-r.is-shut){transform:translate(17cqw,9cqw)}
.ocu-panel{min-height:0;padding:2.4cqw 3.2cqw;line-height:1.25;backface-visibility:hidden}
.ocu-panel.is-shut{opacity:0}.ocu-b:not(.is-shut),.ocu-r.is-shut{transition-delay:calc(var(--ocu-ms)*.24)}
.ocu-k{color:var(--signal-ink)}
`}</style>
      <div className="ocu-grid">
        <div className="ocu-panel">
          <div className="ocu-k">01</div>
          <div className="ocu-t">{cn ? "折页封面" : "Cover"}</div>
          <div className="ocu-s">{cn ? "设计年展" : "Annual show"}</div>
        </div>
        <div
          aria-hidden={step < 1}
          className={`ocu-panel ocu-r ${step < 1 ? "is-shut" : ""}`}
        >
          <div className="ocu-k">02</div>
          <div className="ocu-t">{cn ? "展览邀请" : "Invitation"}</div>
          <div className="ocu-s">{cn ? "苏黎世" : "Zürich"}</div>
        </div>
        <div
          aria-hidden={step < 2}
          className={`ocu-panel ocu-b ${step < 2 ? "is-shut" : ""}`}
        >
          <div className="ocu-k">03 · {cn ? "完整内容" : "FULL BRIEF"}</div>
          <div className="ocu-t">
            {cn
              ? "瑞士设计年展 · 2026 秋季特刊"
              : "Swiss Design Annual · Autumn 2026"}
          </div>
          <div className="ocu-s">{cn ? "设计博物馆" : "Design Museum"}</div>
        </div>
      </div>
      <div className="ocu-row">
        {[0, 1, 2].map((s) => (
          <button
            aria-pressed={s === step}
            key={s}
            type="button"
            className={`ocu-btn ${step === s ? "is-on" : ""}`}
            onClick={() => setStep(s as 0 | 1 | 2)}
          >
            {s === 0
              ? cn
                ? "合上"
                : "Folded"
              : s === 1
                ? cn
                  ? "半开"
                  : "Half"
                : cn
                  ? "全开"
                  : "Open"}
          </button>
        ))}
      </div>
    </div>
  );
}
