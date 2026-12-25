"use client";
import React, { useState } from "react";

const STEPS = [
  { no: "01", kind: "命题", text: "为什么好动效几乎看不见？", words: 120, min: "1m" },
  { no: "02", kind: "摘要", text: "克制位移、锚定参照、支持中途打断。", words: 380, min: "2m" },
  { no: "03", kind: "小节", text: "空间连续 · 速度继承 · 无障碍降级", words: 1240, min: "5m" },
  { no: "04", kind: "脚注", text: "[1] WWDC Fluid Interfaces · [2] Raster", words: 1480, min: "6m" },
];

export function LongformOutlineUnfoldDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 360,
  stagger = 50,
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
  const [stage, setStage] = useState(2);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const cur = STEPS[stage];
  const progress = ((stage + 1) / STEPS.length) * 100;

  return (
    <div
      className="rm-lou"
      data-craft="longform-outline-unfold"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-lou{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;color:#18181B}
        :is([data-theme='dark'] .rm-lou,.rm-lou[data-dark='true']){background:#111113;color:#F4F4F5}
        .lou-head{width:70cqw;display:flex;justify-content:space-between;align-items:baseline}
        .lou-head small{font:600 1.6cqw ui-monospace,monospace;letter-spacing:.08em;color:#71717A}
        .lou-head strong{font:700 2cqw ui-monospace,monospace;color:#E0311F}
        .lou-wrap{position:relative;width:70cqw;display:grid;gap:1.6cqw;padding-left:3.4cqw}
        .lou-rail{position:absolute;left:.8cqw;top:1.4cqw;bottom:1.4cqw;width:2px;background:rgba(24,24,27,.12);border-radius:99px;overflow:hidden}
        :is([data-theme='dark'] .rm-lou,.rm-lou[data-dark='true']) .lou-rail{background:rgba(255,255,255,.12)}
        .lou-rail i{display:block;width:100%;background:#E0311F;transition:height var(--ms) cubic-bezier(.22,1,.36,1)}
        .lou-row{position:relative;appearance:none;border:0;text-align:left;width:100%;background:#fff;color:#18181B;padding:2cqw 2.6cqw;border-radius:1.2cqw;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:1.8cqw;cursor:pointer;box-shadow:0 6px 16px -12px rgba(0,0,0,.18),inset 0 0 0 1px rgba(24,24,27,.07);transition:opacity var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1),box-shadow var(--ms) ease}
        :is([data-theme='dark'] .rm-lou,.rm-lou[data-dark='true']) .lou-row{background:#1A1A1E;color:#F4F4F5;box-shadow:0 6px 18px -12px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.1)}
        .lou-row::before{content:"";position:absolute;left:-3.1cqw;top:50%;width:1.4cqw;height:1.4cqw;border-radius:50%;transform:translateY(-50%);background:var(--dot,#D4D4D8);box-shadow:0 0 0 2px #F4F4F5;transition:background var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-lou,.rm-lou[data-dark='true']) .lou-row::before{box-shadow:0 0 0 2px #111113}
        .lou-row.is-now{box-shadow:0 12px 24px -16px rgba(224,49,31,.42),inset 0 0 0 1px rgba(224,49,31,.38)}
        .lou-row .l-no{font:700 1.5cqw ui-monospace,monospace;color:#E0311F}
        .lou-row .l-txt{font-size:2cqw;font-weight:560;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .lou-row .l-kind{font:500 1.5cqw ui-monospace,monospace;color:#71717A}
        .lou-foot{width:70cqw;display:flex;justify-content:space-between;align-items:center}
        .lou-foot small{font-size:1.7cqw;color:#71717A}
        .lou-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.05cqw 3cqw;border-radius:99px;font-size:1.95cqw;font-weight:620;cursor:pointer;transition:transform 160ms ease,background var(--ms) ease}
        :is([data-theme='dark'] .rm-lou,.rm-lou[data-dark='true']) .lou-btn{background:#F4F4F5;color:#111113}
        .lou-btn:active{transform:scale(.95)}
      `}</style>

      <div className="lou-head">
        <small>LONGFORM · OUTLINE TREE</small>
        <strong>
          {cur.words} 字 · {cur.min}
        </strong>
      </div>

      <div className="lou-wrap">
        <div className="lou-rail" aria-hidden>
          <i style={{ height: `${progress}%` }} />
        </div>
        {STEPS.map((s, i) => {
          const vis = i <= stage;
          const now = i === stage;
          return (
            <button
              key={s.no}
              type="button"
              className={"lou-row" + (now ? " is-now" : "")}
              onClick={() => setStage(i)}
              style={
                {
                  opacity: vis ? 1 : 0.28,
                  transform: vis ? "translateX(0)" : "translateX(-1.8cqw)",
                  transitionDelay: `${i * Math.min(45, stagger)}ms`,
                  "--dot": vis ? "#E0311F" : "#A1A1AA",
                } as React.CSSProperties
              }
            >
              <span className="l-no">{s.no}</span>
              <span className="l-txt">{s.text}</span>
              <span className="l-kind">{s.kind}</span>
            </button>
          );
        })}
      </div>

      <div className="lou-foot">
        <small>{lang === "zh" ? "点击任意层级直达" : "Click any layer"}</small>
        <button
          type="button"
          className="lou-btn"
          onClick={() => setStage((s) => (s >= STEPS.length - 1 ? 0 : s + 1))}
        >
          {stage >= STEPS.length - 1
            ? lang === "zh"
              ? "折叠回命题"
              : "Collapse"
            : lang === "zh"
              ? "展开下一层 →"
              : "Unfold next →"}
        </button>
      </div>
    </div>
  );
}
