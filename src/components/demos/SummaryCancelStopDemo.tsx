"use client";
import React, { useState } from "react";

export function SummaryCancelStopDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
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
  const [stopped, setStopped] = useState(false);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );

  return (
    <div
      className="rm-scs"
      data-craft="summary-cancel-stop"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={stopped ? 1 : 0}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        @keyframes scs-blink{0%,100%{opacity:1}50%{opacity:.15}}
        .rm-scs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-scs,.rm-scs[data-dark='true']){background:#111113;color:#F4F4F5}
        .scs-card{width:68cqw;padding:3.6cqw 4cqw;border-radius:2cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;gap:2cqw}
        :is([data-theme='dark'] .rm-scs,.rm-scs[data-dark='true']) .scs-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .scs-head{display:flex;justify-content:space-between;align-items:center}
        .scs-head small{font:650 1.45cqw ui-monospace,monospace;letter-spacing:.08em;color:#71717A}
        .scs-badge{font:700 1.4cqw ui-monospace,monospace;padding:.35cqw 1.2cqw;border-radius:99px;transition:all var(--ms) ease}
        .scs-text{margin:0;font-size:2.35cqw;line-height:1.65;font-weight:480}
        .scs-caret{display:inline-block;width:.8cqw;height:2.4cqw;margin-left:.6cqw;vertical-align:text-bottom;background:#E0311F;border-radius:1px;animation:scs-blink .9s step-end infinite}
        .scs-note{font-size:1.7cqw;color:#71717A;padding-top:1.2cqw;border-top:1px solid rgba(24,24,27,.08);transition:opacity var(--ms) ease}
        :is([data-theme='dark'] .rm-scs,.rm-scs[data-dark='true']) .scs-note{border-color:rgba(255,255,255,.09)}
        .scs-btn{appearance:none;border:0;background:#E0311F;color:#fff;padding:1cqw 3.2cqw;border-radius:99px;font-size:1.85cqw;font-weight:620;cursor:pointer;transition:background var(--ms) ease,transform 160ms ease}
        .scs-btn[aria-pressed='true']{background:#18181B;color:#fff}
        :is([data-theme='dark'] .rm-scs,.rm-scs[data-dark='true']) .scs-btn[aria-pressed='true']{background:#F4F4F5;color:#111113}
        .scs-btn:active{transform:scale(.95)}
      `}</style>

      <div className="scs-card">
        <div className="scs-head">
          <small>SUMMARY STREAM · 148 TOKENS</small>
          <span
            className="scs-badge"
            style={{
              background: stopped ? "rgba(113,113,122,.16)" : "rgba(224,49,31,.12)",
              color: stopped ? "#71717A" : "#E0311F",
            }}
          >
            {stopped ? "STOPPED" : "STREAMING"}
          </span>
        </div>

        <p className="scs-text">
          {lang === "zh"
            ? "瑞士国际主义排版的本质不是刻板，而是用清晰的网格比例与充足留白降低阅读阻力"
            : "Swiss typography reduces reading friction through modular grids and generous negative space"}
          {!stopped && <i className="scs-caret" aria-hidden />}
          {stopped && "…"}
        </p>

        <div className="scs-note">
          {stopped
            ? lang === "zh"
              ? "已保留当前 148 字片段，不会清空用户已读内容。"
              : "Preserved 148 generated tokens without clearing."
            : lang === "zh"
              ? "随时可中止生成，已输出句子原位定格。"
              : "Stop anytime; existing text stays intact."}
        </div>
      </div>

      <button type="button" className="scs-btn" aria-pressed={stopped} onClick={() => setStopped((v) => !v)}>
        {stopped ? (lang === "zh" ? "继续生成" : "Resume stream") : lang === "zh" ? "停止生成" : "Stop"}
      </button>
    </div>
  );
}
