"use client";
import React, { useState } from "react";

export function BatchPickBarDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  rise = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  rise?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const items =
    lang === "zh"
      ? ["海报 A", "海报 B", "海报 C"]
      : ["Poster A", "Poster B", "Poster C"];
  const [sel, setSel] = useState<number[]>([0]);
  const tog = (i: number) =>
    setSel((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  return (
    <div
      className="rm-bpb"
      data-craft="batch-pick-bar"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--bpb-ms": `${ms}ms`, "--bpb-r": `${rise}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-bpb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-bpb[data-dark="true"],[data-theme="dark"] .rm-bpb{background:#111112;color:#F4F4F5}
        .rm-bpb *{box-sizing:border-box}
        .bpb-list{width:56cqw;background:#FFFFFF;border-radius:3.2cqw;overflow:hidden;box-shadow:0 2cqw 4.2cqw -1.6cqw rgba(0,0,0,.1)}
        .rm-bpb[data-dark="true"] .bpb-list,[data-theme="dark"] .rm-bpb .bpb-list{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .bpb-row{appearance:none;border:0;border-bottom:1px solid rgba(128,128,128,.1);background:transparent;color:inherit;font:inherit;width:100%;padding:2.4cqw 3.4cqw;display:flex;justify-content:space-between;align-items:center;cursor:pointer;font-size:2.92cqw;font-weight:560}
        .bpb-row:last-child{border-bottom:0}
        .bpb-dot{width:3.2cqw;height:3.2cqw;border-radius:50%;border:2px solid rgba(128,128,128,.32);transition:all 160ms ease}
        .bpb-row[aria-pressed="true"] .bpb-dot{background:#E0311F;border-color:#E0311F}
        .bpb-bar{padding:1.3cqw 3cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font-size:2.72cqw;display:flex;align-items:center;gap:2.4cqw;transition:transform var(--bpb-ms) var(--settle),opacity var(--bpb-ms) ease}
        .rm-bpb[data-dark="true"] .bpb-bar,[data-theme="dark"] .rm-bpb .bpb-bar{background:#F4F4F5;color:#111112}
        .bpb-bar[data-s="false"]{opacity:0;transform:translateY(var(--bpb-r));pointer-events:none}
        .bpb-bar button{appearance:none;min-height:7.35cqw;border:0;background:transparent;color:#E0311F;font:inherit;font-weight:660;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-bpb *{transition:none!important}}
      `}</style>
      <div className="bpb-list">
        {items.map((it, i) => (
          <button
            key={it}
            type="button"
            className="bpb-row"
            aria-pressed={sel.includes(i)}
            onClick={() => tog(i)}
          >
            <span>{it}</span>
            <i className="bpb-dot" aria-hidden />
          </button>
        ))}
      </div>
      <div className="bpb-bar" data-s={sel.length > 0}>
        <span>
          {lang === "zh" ? `已选 ${sel.length} 项` : `${sel.length} selected`}
        </span>
        <button type="button" onClick={() => setSel([])}>
          {lang === "zh" ? "清空" : "Clear"}
        </button>
      </div>
    </div>
  );
}
