"use client";
import React, { useState } from "react";

export function MiniPlayerMorphDemo({
  lang = "zh",
  sceneId = "light",
  duration = 400,
  width = 66,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  width?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);

  return (
    <div
      className="rm-mpm"
      data-craft="mini-player-morph"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--mpm-ms": `${ms}ms`,
          "--mpm-w": `${width}cqw`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-mpm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-mpm[data-dark="true"],[data-theme="dark"] .rm-mpm{background:#111112;color:#F4F4F5}
        .rm-mpm *{box-sizing:border-box}
        .mpm-shell{background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.14),0 .4cqw 1cqw rgba(0,0,0,.04);overflow:hidden;transition:width var(--mpm-ms) var(--settle),height var(--mpm-ms) var(--settle),border-radius var(--mpm-ms) var(--settle)}
        .rm-mpm[data-dark="true"] .mpm-shell,[data-theme="dark"] .rm-mpm .mpm-shell{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .mpm-shell[data-open="false"]{width:40cqw;height:11.6cqw;border-radius:99px}
        .mpm-shell[data-open="true"]{width:var(--mpm-w);height:28cqw;border-radius:3.6cqw}
        .mpm-top{display:flex;align-items:center;justify-content:space-between;padding:2.0cqw 2.4cqw;gap:2cqw;cursor:pointer}
        .mpm-l{display:flex;align-items:center;gap:2cqw}
        .mpm-disc{width:7.2cqw;height:7.2cqw;border-radius:50%;background:#18181B;position:relative;flex:none;animation:mpm-spin 6s linear infinite}
        .mpm-disc::after{content:"";position:absolute;inset:2.4cqw;border-radius:50%;background:#E0311F}
        .mpm-shell[data-play="false"] .mpm-disc{animation-play-state:paused}
        @keyframes mpm-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        .mpm-info strong{display:block;font-size:3cqw;font-weight:640;white-space:nowrap}
        .mpm-info span{display:block;font-size:2.52cqw;opacity:.48}
        .mpm-toggle{appearance:none;border:0;width:6.8cqw;height:6.8cqw;border-radius:50%;background:rgba(128,128,128,.12);color:inherit;font-size:2.8cqw;cursor:pointer;display:grid;place-items:center}
        .mpm-extra{padding:1cqw 3.4cqw 3cqw;display:flex;flex-direction:column;gap:2cqw;transition:opacity calc(var(--mpm-ms) * .7) ease}
        .mpm-shell[data-open="false"] .mpm-extra{opacity:0;pointer-events:none}
        .mpm-prog{height:1cqw;border-radius:99px;background:rgba(128,128,128,.16);overflow:hidden}
        .mpm-prog i{display:block;width:44%;height:100%;background:#E0311F;border-radius:99px}
        .mpm-ctrl{display:flex;justify-content:space-between;align-items:center;font-size:2.64cqw;opacity:.6}
        .mpm-ctrl button{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-weight:600;padding:1.48cqw 2cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-mpm *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="mpm-shell" data-open={open} data-play={playing}>
        <div className="mpm-top" onClick={() => setOpen((v) => !v)}>
          <div className="mpm-l">
            <i className="mpm-disc" aria-hidden />
            <div className="mpm-info">
              <strong>{lang === "zh" ? "午夜频率" : "Midnight"}</strong>
              <span>
                {open
                  ? lang === "zh"
                    ? "点击收起"
                    : "Tap to shrink"
                  : lang === "zh"
                    ? "展开播放器"
                    : "Expand"}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="mpm-toggle"
            aria-label={open ? "Collapse" : "Expand"}
            onClick={(e) => {
              e.stopPropagation();
              setOpen((v) => !v);
            }}
          >
            {open ? "⌄" : "⌃"}
          </button>
        </div>

        <div className="mpm-extra" inert={!open}>
          <div className="mpm-prog">
            <i />
          </div>
          <div className="mpm-ctrl">
            <span>01:28</span>
            <button type="button" onClick={() => setPlaying((v) => !v)}>
              {playing
                ? lang === "zh"
                  ? "暂停"
                  : "Pause"
                : lang === "zh"
                  ? "播放"
                  : "Play"}
            </button>
            <span>03:20</span>
          </div>
        </div>
      </div>
    </div>
  );
}
