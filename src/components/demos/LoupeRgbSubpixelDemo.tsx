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
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));
  const [pos, setPos] = useState({ x: 56, y: 46 });
  void sceneId;
  const mag = 1 + zoom / 36;
  function key(e: React.KeyboardEvent<HTMLDivElement>) {
    const step: Record<string, number[]> = {
      ArrowUp: [0, -4],
      ArrowDown: [0, 4],
      ArrowLeft: [-4, 0],
      ArrowRight: [4, 0],
    };
    if (!Object.hasOwn(step, e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const [x, y] = step[e.key];
    setPos((p) => ({
      x: Math.max(16, Math.min(84, p.x + x)),
      y: Math.max(24, Math.min(76, p.y + y)),
    }));
  }

  function move(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({
      x: Math.max(18, Math.min(82, ((e.clientX - r.left) / r.width) * 100)),
      y: Math.max(22, Math.min(78, ((e.clientY - r.top) / r.height) * 100)),
    });
  }

  return (
    <div
      className="rm-lrs"
      data-craft="loupe-rgb-subpixel"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--lrs-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-lrs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;align-items:center;justify-content:center;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;cursor:none}
        [data-theme="dark"] .rm-lrs{background:#111112;color:#F4F4F5}
        .rm-lrs *{box-sizing:border-box}
        .lrs-poster{position:relative;width:72cqw;height:48cqw;background:#FFFFFF;border-radius:2cqw;border:0;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1);display:flex;align-items:center;justify-content:center;overflow:hidden}
        .lrs-word{font-size:14cqw;font-weight:800;letter-spacing:-.06em;color:#18181B}
        .lrs-lens{position:absolute;width:22cqw;height:22cqw;border-radius:50%;transform:translate(-50%,-50%);border:.45cqw solid rgba(24,24,27,.8);box-shadow:0 1.4cqw 2.8cqw rgba(0,0,0,.22),inset 2px 0 0 rgba(255,0,0,.45),inset -2px 0 0 rgba(0,180,255,.45);backdrop-filter:contrast(1.18);background:repeating-linear-gradient(90deg,rgba(255,0,0,.08) 0 1px,rgba(0,255,0,.08) 1px 2px,rgba(0,120,255,.08) 2px 3px);pointer-events:none;transition:left var(--lrs-ms) ease-out,top var(--lrs-ms) ease-out}
        .lrs-tag{position:absolute;bottom:2.8cqw;font-size:2.67cqw;color:var(--sub);font-weight:600}
        @media(prefers-reduced-motion:reduce){.rm-lrs *{transition:none!important}}
      .rm-lrs .lrs-poster{cursor:crosshair;background:var(--paper)}.lrs-word{color:var(--ink);font-size:20cqw;line-height:1}.lrs-lens{background:var(--paper);border:0;overflow:hidden;pointer-events:none;transition:none;box-shadow:0 1.2cqw 3.5cqw #0003,inset 0 0 1.6cqw #9995}.lrs-lens .lrs-word{position:absolute;top:50%;left:50%;text-shadow:-.56cqw .12cqw #f34,.56cqw -.12cqw #35caf8}
`}</style>
      <div
        className="lrs-poster"
        role="group"
        aria-label={cn ? "方向键移动棱镜" : "Move prism with arrow keys"}
        tabIndex={0}
        data-region=""
        onKeyDown={key}
        onPointerMove={move}
        onPointerDown={(e) => {
          if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
          move(e);
        }}
      >
        <div className="lrs-word">RGB</div>
        <div
          className="lrs-lens"
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
        >
          <span
            aria-hidden
            className="lrs-word"
            style={{
              transform: `translate(calc(-50% + ${(50 - pos.x) * 0.72 * mag}cqw),calc(-50% + ${(50 - pos.y) * 0.48 * mag}cqw)) scale(${mag})`,
            }}
          >
            RGB
          </span>
        </div>
      </div>
      <div className="lrs-tag">
        {cn ? "移动透镜，观察字母边缘" : "Move pointer for prism fringe"}
      </div>
    </div>
  );
}
