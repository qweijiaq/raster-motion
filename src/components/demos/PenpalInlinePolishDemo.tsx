"use client";
import React, { useState } from "react";

const MODES = [
  { key: "orig", zh: "原文", en: "Original" },
  { key: "tr", zh: "翻译", en: "Translate" },
  { key: "polish", zh: "润色", en: "Polish" },
] as const;

export function PenpalInlinePolishDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 320,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  pad?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [m, setM] = useState(2);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const isPolish = m === 2;
  const isTr = m === 1;

  return (
    <div
      className="rm-pip"
      data-craft="penpal-inline-polish"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-pip{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#EFECE6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;color:#18181B}
        :is([data-theme='dark'] .rm-pip,.rm-pip[data-dark='true']){background:#111113;color:#F4F4F5}
        .pip-sheet{position:relative;width:72cqw;border-radius:1.8cqw;background:#FFFEFC;color:#18181B;overflow:hidden;box-shadow:0 18px 36px -22px rgba(24,24,27,.28),0 0 0 1px rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-pip,.rm-pip[data-dark='true']) .pip-sheet{background:#1A1A1E;color:#F4F4F5;box-shadow:0 18px 40px -22px rgba(0,0,0,.65),0 0 0 1px rgba(255,255,255,.1)}
        .pip-airmail{height:1.1cqw;width:100%;background:repeating-linear-gradient(-45deg,#E0311F 0 2.2cqw,transparent 2.2cqw 3.4cqw,#1D4ED8 3.4cqw 5.6cqw,transparent 5.6cqw 6.8cqw);opacity:.78}
        .pip-body{padding:3.8cqw 4.4cqw 4cqw;display:grid;gap:2.2cqw}
        .pip-head{display:flex;justify-content:space-between;align-items:center;padding-bottom:1.8cqw;border-bottom:1px solid rgba(24,24,27,.09)}
        :is([data-theme='dark'] .rm-pip,.rm-pip[data-dark='true']) .pip-head{border-color:rgba(255,255,255,.1)}
        .pip-head small{font:600 1.55cqw ui-monospace,monospace;letter-spacing:.08em;color:#71717A}
        .pip-stamp{font:700 1.45cqw ui-monospace,monospace;padding:.35cqw 1.2cqw;border:1px solid rgba(224,49,31,.45);border-radius:99px;color:#E0311F;letter-spacing:.06em}
        .pip-sentence{margin:0;font-size:3cqw;line-height:1.6;font-weight:500;letter-spacing:-.015em}
        .pip-orig{position:relative;display:inline-block;padding:0 .2cqw;transition:color var(--ms) ease,opacity var(--ms) ease}
        .pip-orig::after{content:"";position:absolute;left:0;right:0;top:54%;height:2px;background:#E0311F;transform-origin:0 50%;transform:scaleX(var(--strike,0));transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .pip-new{display:inline-grid;vertical-align:baseline;margin-left:.6cqw;max-width:var(--new-w,0cqw);opacity:var(--new-o,0);overflow:hidden;white-space:nowrap;color:#E0311F;font-weight:680;border-bottom:1.5px dashed rgba(224,49,31,.45);transform:translateY(var(--new-y,4px));transition:max-width var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .pip-note{display:grid;gap:.8cqw;padding:1.8cqw 2.2cqw;border-radius:1.1cqw;background:rgba(24,24,27,.035);border-left:2px solid #E0311F;transition:opacity var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-pip,.rm-pip[data-dark='true']) .pip-note{background:rgba(255,255,255,.05)}
        .pip-note b{font:650 1.6cqw ui-monospace,monospace;letter-spacing:.04em;color:#E0311F}
        .pip-note span{font-size:2cqw;line-height:1.5;color:#52525B}
        :is([data-theme='dark'] .rm-pip,.rm-pip[data-dark='true']) .pip-note span{color:#D4D4D8}
        .pip-tabs{position:relative;display:grid;grid-template-columns:repeat(3,1fr);width:48cqw;padding:.6cqw;border-radius:99px;background:rgba(24,24,27,.07);box-shadow:inset 0 0 0 1px rgba(24,24,27,.07)}
        :is([data-theme='dark'] .rm-pip,.rm-pip[data-dark='true']) .pip-tabs{background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}
        .pip-pill{position:absolute;top:.6cqw;bottom:.6cqw;left:.6cqw;width:calc((100% - 1.2cqw)/3);border-radius:99px;background:#18181B;box-shadow:0 4px 10px -4px rgba(0,0,0,.35);transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-pip,.rm-pip[data-dark='true']) .pip-pill{background:#F4F4F5}
        .pip-tabs button{position:relative;z-index:1;appearance:none;border:0;background:transparent;color:#52525B;padding:1cqw 0;font-size:2cqw;font-weight:620;cursor:pointer;transition:color var(--ms) ease}
        :is([data-theme='dark'] .rm-pip,.rm-pip[data-dark='true']) .pip-tabs button{color:#A1A1AA}
        .pip-tabs button[aria-pressed='true']{color:#fff}
        :is([data-theme='dark'] .rm-pip,.rm-pip[data-dark='true']) .pip-tabs button[aria-pressed='true']{color:#111113}
      `}</style>

      <article className="pip-sheet">
        <div className="pip-airmail" aria-hidden />
        <div className="pip-body">
          <div className="pip-head">
            <small>AIRMAIL · LONDON → ZÜRICH</small>
            <span className="pip-stamp">{isPolish ? "DIFF +1" : isTr ? "ZH-CN" : "RAW"}</span>
          </div>

          <p className="pip-sentence">
            The morning train was{" "}
            <span
              className="pip-orig"
              style={
                {
                  "--strike": isPolish ? 1 : 0,
                  color: isPolish ? "#A1A1AA" : "inherit",
                  opacity: isPolish ? 0.72 : 1,
                } as React.CSSProperties
              }
            >
              very good
            </span>
            <span
              className="pip-new"
              style={
                {
                  "--new-w": isPolish ? "24cqw" : "0cqw",
                  "--new-o": isPolish ? 1 : 0,
                  "--new-y": isPolish ? "0px" : "4px",
                } as React.CSSProperties
              }
            >
              spot on time
            </span>{" "}
            today.
          </p>

          <div
            className="pip-note"
            style={{
              opacity: m === 0 ? 0.62 : 1,
              borderLeftColor: isPolish ? "#E0311F" : isTr ? "#1D4ED8" : "#A1A1AA",
            }}
          >
            <b style={{ color: isPolish ? "#E0311F" : isTr ? "#1D4ED8" : "#71717A" }}>
              {isPolish
                ? "INLINE POLISH · 句内无遮挡修订"
                : isTr
                  ? "TRANSLATION · 行间对照"
                  : "HINT · 保留上下文"}
            </b>
            <span>
              {isPolish
                ? "用 spot on time 替代泛化的 very good，划线与建议落在原句位置，无需关掉弹窗核对。"
                : isTr
                  ? "今天早班列车非常准点。"
                  : "点击下方「翻译」或「润色」，所有改动直接原位展开。"}
            </span>
          </div>
        </div>
      </article>

      <div className="pip-tabs" role="group" aria-label={lang === "zh" ? "润色视图" : "Polish mode"}>
        <i
          className="pip-pill"
          style={{ transform: `translateX(${m * 100}%)` }}
          aria-hidden
        />
        {MODES.map((t, i) => (
          <button
            key={t.key}
            type="button"
            aria-pressed={m === i}
            onClick={() => setM(i)}
          >
            {lang === "zh" ? t.zh : t.en}
          </button>
        ))}
      </div>
    </div>
  );
}
