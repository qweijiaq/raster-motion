"use client";
import React, { useState } from "react";

export function CrosshairSnapGridDemo({
  lang = "zh",
  sceneId = "light",
  duration = 240,
  radius = 6,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  radius?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));
  const [pos, setPos] = useState({ c: 2, r: 1 });
  const cols = [0, 1, 2, 3];
  const rows = [0, 1, 2];
  return (
    <div
      className="rm-csg"
      data-craft="crosshair-snap-grid"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--csg-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-csg{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-csg[data-dark="true"],[data-theme="dark"] .rm-csg{background:#111112;color:#F4F4F5}
        .rm-csg *{box-sizing:border-box}
        .csg-box{position:relative;width:58cqw;height:36cqw;border-radius:3.2cqw;background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);overflow:hidden}
        .rm-csg[data-dark="true"] .csg-box,[data-theme="dark"] .rm-csg .csg-box{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .csg-node{appearance:none;border:0;background:transparent;cursor:crosshair;display:grid;place-items:center;position:relative;z-index:2}
        .csg-dot{border-radius:50%;background:currentColor;opacity:.25;transition:transform 160ms ease,opacity 160ms ease}
        .csg-node[data-a="true"] .csg-dot{opacity:1;background:#E0311F;transform:scale(1.5)}
        .csg-hx,.csg-hy{position:absolute;background:#E0311F;opacity:.35;pointer-events:none;transition:transform var(--csg-ms) var(--settle)}
        .csg-hx{left:0;right:0;height:1px;top:0}
        .csg-hy{top:0;bottom:0;width:1px;left:0}
        .csg-read{font-size:2.72cqw;opacity:.7;font-weight:600;letter-spacing:.08em}
        @media(prefers-reduced-motion:reduce){.rm-csg *{transition:none!important}}
      `}</style>
      <div className="csg-box">
        <span
          className="csg-hx"
          style={{ transform: `translateY(${((pos.r + 0.5) / 3) * 36}cqw)` }}
          aria-hidden
        />
        <span
          className="csg-hy"
          style={{ transform: `translateX(${((pos.c + 0.5) / 4) * 58}cqw)` }}
          aria-hidden
        />
        {rows.flatMap((r) =>
          cols.map((c) => (
            <button
              key={`${c}-${r}`}
              type="button"
              className="csg-node"
              data-a={pos.c === c && pos.r === r}
              aria-label={`Node ${c + 1},${r + 1}`}
              onPointerEnter={() => setPos({ c, r })}
              onClick={() => setPos({ c, r })}
            >
              <i
                className="csg-dot"
                style={{ width: `${radius}px`, height: `${radius}px` }}
              />
            </button>
          )),
        )}
      </div>
      <span className="csg-read" aria-live="polite">
        {lang === "zh"
          ? `坐标 (${pos.c + 1}, ${pos.r + 1})`
          : `SNAP (${pos.c + 1}, ${pos.r + 1})`}
      </span>
    </div>
  );
}
