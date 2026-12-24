"use client";
import React, { useState } from "react";

export function LoupeRgbSubpixelDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 240,
  zoom = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  zoom?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const [pos, setPos] = useState({ x: 56, y: 46 });
  void sceneId;
  void zoom;

  function move(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({
      x: Math.max(18, Math.min(82, ((e.clientX - r.left) / r.width) * 100)),
      y: Math.max(22, Math.min(78, ((e.clientY - r.top) / r.height) * 100)),
    });
  }

  return (
    <div className="rm-lrs" onPointerMove={move} style={{ "--lrs-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-lrs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;align-items:center;justify-content:center;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;cursor:none}
        [data-theme="dark"] .rm-lrs{background:#111112;color:#F4F4F5}
        .rm-lrs *{box-sizing:border-box}
        .lrs-poster{position:relative;width:72cqw;height:48cqw;background:#FFFFFF;border-radius:2cqw;border:1px solid rgba(0,0,0,.07);box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1);display:flex;align-items:center;justify-content:center;overflow:hidden}
        .lrs-word{font-size:14cqw;font-weight:800;letter-spacing:-.06em;color:#18181B}
        .lrs-lens{position:absolute;width:22cqw;height:22cqw;border-radius:50%;transform:translate(-50%,-50%);border:.45cqw solid rgba(24,24,27,.8);box-shadow:0 1.4cqw 2.8cqw rgba(0,0,0,.22),inset 2px 0 0 rgba(255,0,0,.45),inset -2px 0 0 rgba(0,180,255,.45);backdrop-filter:contrast(1.18);background:repeating-linear-gradient(90deg,rgba(255,0,0,.08) 0 1px,rgba(0,255,0,.08) 1px 2px,rgba(0,120,255,.08) 2px 3px);pointer-events:none;transition:left var(--lrs-ms) ease-out,top var(--lrs-ms) ease-out}
        .lrs-tag{position:absolute;bottom:2.8cqw;font-size:1.95cqw;color:#8E8E93;font-weight:600}
        @media(prefers-reduced-motion:reduce){.rm-lrs *{transition:none!important}}
      `}</style>
      <div className="lrs-poster">
        <div className="lrs-word">RGB</div>
        <div className="lrs-lens" style={{ left: `${pos.x}%`, top: `${pos.y}%` }} />
      </div>
      <div className="lrs-tag">{cn ? "移动指针观察色散与子像素棱镜" : "Move pointer for prism fringe"}</div>
    </div>
  );
}
