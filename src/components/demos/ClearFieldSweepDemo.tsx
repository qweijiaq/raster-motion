"use client";
import React, { useState } from "react";

export function ClearFieldSweepDemo({
  lang = "zh",
  sceneId = "light",
  duration = 300,
  travel = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const [cleared, setCleared] = useState(false);
  return (
    <div
      className="rm-cfs"
      data-craft="clear-field-sweep"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--cfs-ms": `${ms}ms`,
          "--cfs-t": `${travel}px`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-cfs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-cfs[data-dark="true"],[data-theme="dark"] .rm-cfs{background:#111112;color:#F4F4F5}
        .rm-cfs *{box-sizing:border-box}
        .cfs-bar{width:62cqw;height:11.6cqw;padding:0 2.2cqw 0 3.6cqw;border-radius:99px;background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;align-items:center;justify-content:space-between;overflow:hidden}
        .rm-cfs[data-dark="true"] .cfs-bar,[data-theme="dark"] .rm-cfs .cfs-bar{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .cfs-text{font-size:3.13cqw;font-weight:560;transition:transform var(--cfs-ms) var(--settle),opacity var(--cfs-ms) ease}
        .cfs-bar[data-c="true"] .cfs-text{opacity:.38;transform:translateX(calc(var(--cfs-t) * -.6))}
        .cfs-x{appearance:none;border:0;width:7.4cqw;height:7.4cqw;border-radius:50%;background:rgba(128,128,128,.14);color:inherit;font-size:3.13cqw;cursor:pointer;display:grid;place-items:center;transition:transform var(--cfs-ms) var(--settle),opacity var(--cfs-ms) ease}
        .cfs-bar[data-c="true"] .cfs-x{transform:scale(0);opacity:0;pointer-events:none}
        .cfs-restore{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.68cqw;font-weight:580;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-cfs *{transition:none!important}}
      `}</style>
      <div className="cfs-bar" data-c={cleared}>
        <span className="cfs-text">
          {cleared
            ? lang === "zh"
              ? "搜索动效案例…"
              : "Search studies…"
            : lang === "zh"
              ? "瑞士网格弹簧"
              : "Swiss spring grid"}
        </span>
        <button
          type="button"
          className="cfs-x"
          aria-label="Clear"
          onClick={() => setCleared(true)}
        >
          ×
        </button>
      </div>
      <button
        type="button"
        className="cfs-restore"
        onClick={() => setCleared((v) => !v)}
      >
        {cleared
          ? lang === "zh"
            ? "填入关键词"
            : "Restore Query"
          : lang === "zh"
            ? "一键清空"
            : "Clear Field"}
      </button>
    </div>
  );
}
