"use client";
import React, { useState } from "react";

const NOTES = [
  { zh: "记得在周五前完成排版校对与色样核对。", en: "Review final grid proof and color swatch by Friday.", tag: "01" },
  { zh: "把首页留白再放宽 8px，视觉会更从容。", en: "Give the hero margin 8px more breathing room.", tag: "02" },
  { zh: "确认所有动效都支持减少动态效果偏好。", en: "Verify every motion respects reduced-motion prefs.", tag: "03" },
];

export function StickyNoteCurlDemo({
  lang = "zh",
  sceneId = "butter",
  duration = 460,
  angle = 26,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const paper = sceneId === "mint" ? "#E8F5EC" : "#FEF3C7";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [idx, setIdx] = useState(0);
  const [peeling, setPeeling] = useState(false);

  function peel() {
    if (peeling) return;
    setPeeling(true);
    window.setTimeout(() => {
      setIdx((i) => (i + 1) % NOTES.length);
      setPeeling(false);
    }, Math.max(160, Math.round(ms * 0.72)));
  }

  const cur = NOTES[idx];
  const next = NOTES[(idx + 1) % NOTES.length];

  return (
    <div
      className="rm-snc"
      style={
        {
          "--snc-ms": ms + "ms",
          "--snc-bg": paper,
          "--snc-ang": angle + "deg",
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-snc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-snc{background:#111112;color:#F4F4F5}
        .rm-snc *{box-sizing:border-box}
        .snc-stack{position:relative;width:44cqw;height:44cqw}
        .snc-note{position:absolute;inset:0;background:var(--snc-bg);color:#18181B;border-radius:1.4cqw 1.4cqw 1.4cqw 1.4cqw;padding:4.6cqw;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.11);transform-origin:0% 0%;transition:transform var(--snc-ms) cubic-bezier(.32,.72,0,1),opacity var(--snc-ms) ease}
        .snc-note.is-under{transform:rotate(-2deg) scale(.97);opacity:.92;filter:brightness(.97)}
        .snc-note.is-peel{transform:translate(18cqw,-14cqw) rotate(var(--snc-ang)) scale(.92);opacity:0}
        .snc-top{display:flex;justify-content:space-between;align-items:center;font-size:1.95cqw;color:rgba(24,24,27,.55);font-weight:600;letter-spacing:.08em}
        .snc-body{font-size:3.25cqw;line-height:1.48;font-weight:580;letter-spacing:-.02em}
        .snc-foot{font-size:1.9cqw;color:rgba(24,24,27,.48)}
        .snc-curl{appearance:none;border:0;padding:0;position:absolute;right:0;bottom:0;width:12cqw;height:12cqw;background:linear-gradient(135deg,rgba(255,255,255,.78) 48%,rgba(0,0,0,.12) 50%,transparent 52%);border-radius:1.6cqw 0 0 0;cursor:pointer;box-shadow:-.5cqw -.5cqw 1cqw rgba(0,0,0,.08);transition:width 180ms cubic-bezier(.22,1,.36,1),height 180ms cubic-bezier(.22,1,.36,1)}
        .snc-curl:hover{width:15cqw;height:15cqw}
        .snc-hint{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2cqw;font-weight:600;padding:.9cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 150ms ease}
        .snc-hint:hover{background:rgba(128,128,128,.2)}
        @media(prefers-reduced-motion:reduce){.rm-snc *{transition:none!important}}
      `}</style>
      <div className="snc-stack">
        <div className="snc-note is-under" aria-hidden>
          <div className="snc-top"><span>NOTE · {next.tag}</span><span>NEXT</span></div>
          <div className="snc-body">{cn ? next.zh : next.en}</div>
          <div className="snc-foot">{cn ? "待办便签" : "Desk memo"}</div>
        </div>
        <div className={`snc-note ${peeling ? "is-peel" : ""}`}>
          <div className="snc-top"><span>NOTE · {cur.tag}</span><span>{idx + 1} / {NOTES.length}</span></div>
          <div className="snc-body">{cn ? cur.zh : cur.en}</div>
          <div className="snc-foot">{cn ? "点右下角撕下" : "Peel corner"}</div>
          <button type="button" className="snc-curl" onClick={peel} aria-label={cn ? "撕下这张便签" : "Peel sticky note"} />
        </div>
      </div>
      <button type="button" className="snc-hint" onClick={peel}>
        {cn ? "撕下看下一张" : "Peel next note"}
      </button>
    </div>
  );
}
