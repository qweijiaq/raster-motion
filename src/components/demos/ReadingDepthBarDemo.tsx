"use client";
import React, { useState } from "react";

export function ReadingDepthBarDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
  elastic = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  elastic?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const stops = [25, 65, 100];
  const [idx, setIdx] = useState(1);
  const [over, setOver] = useState(false);
  const pct = stops[idx];
  return (
    <div
      className="rm-rdb"
      data-craft="reading-depth-bar"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-rdb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-rdb[data-dark="true"],[data-theme="dark"] .rm-rdb{background:#111112;color:#F4F4F5}
        .rm-rdb *{box-sizing:border-box}
        .rdb-card{width:64cqw;background:#FFFFFF;border-radius:3.6cqw;overflow:hidden;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11)}
        .rm-rdb[data-dark="true"] .rdb-card,[data-theme="dark"] .rm-rdb .rdb-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .rdb-rail{height:1.1cqw;background:rgba(128,128,128,.12);overflow:hidden}
        .rdb-fill{height:100%;background:#E0311F;transform-origin:0 50%;transition:width ${ms}ms var(--settle),transform 220ms cubic-bezier(.34,1.5,.64,1)}
        .rdb-body{padding:4cqw 4.4cqw;display:flex;flex-direction:column;gap:1.4cqw}
        .rdb-body strong{font-size:3.6cqw;font-weight:680}
        .rdb-body span{font-size:2.72cqw;opacity:.54}
        .rdb-tabs{display:flex;gap:1cqw}
        .rdb-tabs button{appearance:none;min-height:7.35cqw;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2cqw;border-radius:99px;cursor:pointer}
        .rdb-tabs button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-rdb[data-dark="true"] .rdb-tabs button[aria-pressed="true"],[data-theme="dark"] .rm-rdb .rdb-tabs button[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-rdb *{transition:none!important}}
      `}</style>
      <div className="rdb-card">
        <div className="rdb-rail">
          <div
            className="rdb-fill"
            style={{
              width: `${pct}%`,
              transform: over ? `scaleY(${1 + elastic / 10})` : "scaleY(1)",
            }}
          />
        </div>
        <div className="rdb-body">
          <strong aria-live="polite">{pct}%</strong>
          <span>
            {over
              ? lang === "zh"
                ? "已越界触发弹性回弹"
                : "Overscroll elasticity"
              : lang === "zh"
                ? "顶边阅读进度导轨"
                : "Top reading depth rail"}
          </span>
        </div>
      </div>
      <div className="rdb-tabs">
        {stops.map((s, i) => (
          <button
            key={s}
            type="button"
            aria-pressed={idx === i && !over}
            onClick={() => {
              setOver(false);
              setIdx(i);
            }}
          >
            {s}%
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setIdx(2);
            setOver(true);
            window.setTimeout(() => setOver(false), 320);
          }}
        >
          {lang === "zh" ? "越界" : "Over"}
        </button>
      </div>
    </div>
  );
}
