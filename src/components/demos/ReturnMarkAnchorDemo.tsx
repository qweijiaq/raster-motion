"use client";
import React, { useState } from "react";

export function ReturnMarkAnchorDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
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
  const [atNote, setAtNote] = useState(false);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );

  return (
    <div
      className="rm-rma"
      data-craft="return-mark-anchor"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={atNote ? 1 : 0}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-rma{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-rma,.rm-rma[data-dark='true']){background:#111113;color:#F4F4F5}
        .rma-book{position:relative;width:66cqw;height:34cqw;border-radius:1.8cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);overflow:hidden}
        :is([data-theme='dark'] .rm-rma,.rm-rma[data-dark='true']) .rma-book{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .rma-ribbon{position:absolute;top:0;right:6cqw;width:3.6cqw;height:9cqw;background:#E0311F;clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%);z-index:3;transition:height var(--ms) cubic-bezier(.22,1,.36,1)}
        .rma-track{display:flex;width:200%;height:100%;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .rma-page{width:50%;height:100%;padding:4cqw 4.4cqw;display:flex;flex-direction:column;justify-content:space-between}
        .rma-page small{font:650 1.45cqw ui-monospace,monospace;letter-spacing:.08em;color:#71717A}
        .rma-page b{font:700 6.2cqw/1 ui-monospace,monospace;letter-spacing:-.04em}
        .rma-page p{margin:0;font-size:2cqw;line-height:1.55;color:#52525B}
        :is([data-theme='dark'] .rm-rma,.rm-rma[data-dark='true']) .rma-page p{color:#D4D4D8}
        .rma-foot{display:flex;align-items:center;gap:2cqw}
        .rma-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.05cqw 3cqw;border-radius:99px;font-size:1.85cqw;font-weight:620;cursor:pointer;transition:background var(--ms) ease,transform 160ms ease}
        :is([data-theme='dark'] .rm-rma,.rm-rma[data-dark='true']) .rma-btn{background:#F4F4F5;color:#111113}
        .rma-btn[data-note="true"]{background:#E0311F;color:#fff}
        .rma-btn:active{transform:scale(.95)}
      `}</style>

      <div className="rma-book">
        <i className="rma-ribbon" style={{ height: atNote ? "13cqw" : "8cqw" }} aria-hidden />
        <div className="rma-track" style={{ transform: atNote ? "translateX(-50%)" : "translateX(0)" }}>
          <div className="rma-page">
            <small>BODY · MARKED P.12</small>
            <b>P. 12</b>
            <p>{lang === "zh" ? "正文已落红丝带锚点，跳转尾注后可一键原路返回。" : "Body anchored with ribbon; jump to endnote and return cleanly."}</p>
          </div>
          <div className="rma-page">
            <small style={{ color: "#E0311F" }}>ENDNOTE · REF [14]</small>
            <b style={{ color: "#E0311F" }}>P. 86</b>
            <p>{lang === "zh" ? "[14] 参阅米勒-布罗克曼《平面设计中的网格系统》第 42 页。" : "[14] See Müller-Brockmann, Grid Systems, p. 42."}</p>
          </div>
        </div>
      </div>

      <div className="rma-foot">
        <button
          type="button"
          className="rma-btn"
          data-note={atNote}
          onClick={() => setAtNote((v) => !v)}
        >
          {atNote
            ? lang === "zh"
              ? "← 返回第 12 页锚点"
              : "← Back to p. 12"
            : lang === "zh"
              ? "跳转尾注 [14] →"
              : "Jump to endnote →"}
        </button>
      </div>
    </div>
  );
}
