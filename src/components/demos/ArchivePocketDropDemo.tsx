"use client";
import React, { useState } from "react";

export function ArchivePocketDropDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
  scale = 78,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  scale?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));
  const [stowed, setStowed] = useState(false);
  return (
    <div
      className="rm-apd"
      data-craft="archive-pocket-drop"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--apd-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-apd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-apd[data-dark="true"],[data-theme="dark"] .rm-apd{background:#111112;color:#F4F4F5}
        .rm-apd *{box-sizing:border-box}
        .apd-card{width:52cqw;background:#FFFFFF;border-radius:3.2cqw;padding:3.8cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.14);transition:transform var(--apd-ms) var(--settle),opacity var(--apd-ms) ease}
        :is([data-theme="dark"] [data-craft="archive-pocket-drop"],[data-craft="archive-pocket-drop"][data-dark="true"]) .apd-card{background:#1A1A1E;color:#F4F4F5;box-shadow:0 16px 32px -18px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,255,255,.1)}
        .apd-card[data-s="true"]{transform:translateY(8cqw) scale(${(scale / 100).toFixed(2)});opacity:0;pointer-events:none}
        .apd-card strong{font-size:3.25cqw;font-weight:640}
        .apd-card span{display:block;font-size:2.64cqw;opacity:.5;margin-top:.5cqw}
        .apd-pocket{appearance:none;border:0;padding:1.48cqw 3.4cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:1.4cqw}
        .rm-apd[data-dark="true"] .apd-pocket,[data-theme="dark"] .rm-apd .apd-pocket{background:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-apd *{transition:none!important}}
      `}</style>
      <div className="apd-card" data-s={stowed}>
        <strong>{lang === "zh" ? "设计稿归档" : "Draft Spec"}</strong>
        <span>{lang === "zh" ? "点击下方口袋收入" : "Tap pocket to stow"}</span>
      </div>
      <button
        type="button"
        className="apd-pocket"
        onClick={() => setStowed((v) => !v)}
      >
        <span>
          {stowed
            ? lang === "zh"
              ? "取出文档"
              : "Restore"
            : lang === "zh"
              ? "收入归档"
              : "Archive"}
        </span>
        <strong aria-live="polite">{stowed ? 5 : 4}</strong>
      </button>
    </div>
  );
}
