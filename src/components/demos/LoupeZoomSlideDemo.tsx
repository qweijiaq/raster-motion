"use client";
import React, { useState } from "react";

const STOPS = [1, 1.5, 2, 2.5, 3];

export function LoupeZoomSlideDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 320,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [zoom, setZoom] = useState(2);
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));

  return (
    <div
      className="rm-lzs"
      data-craft="loupe-zoom-slide"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-lzs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.4cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-lzs,.rm-lzs[data-dark='true']){background:#111113;color:#F4F4F5}
        .lzs-stage{position:relative;width:66cqw;height:28cqw;border-radius:1.8cqw;background:#fff;color:#18181B;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 16px 32px -18px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-lzs,.rm-lzs[data-dark='true']) .lzs-stage{background:#1A1A1E;color:#F4F4F5;box-shadow:0 18px 36px -18px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.1)}
        .lzs-halftone{position:absolute;inset:0;background-image:radial-gradient(rgba(24,24,27,.14) 1px,transparent 1px);background-size:10px 10px;opacity:.45;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-lzs,.rm-lzs[data-dark='true']) .lzs-halftone{background-image:radial-gradient(rgba(255,255,255,.12) 1px,transparent 1px)}
        .lzs-lens{position:relative;z-index:2;width:21cqw;height:21cqw;border-radius:50%;border:2px solid #E0311F;display:grid;place-items:center;overflow:hidden;background:rgba(255,255,255,.86);box-shadow:0 16px 30px -12px rgba(224,49,31,.38),inset 0 0 0 1px rgba(255,255,255,.65)}
        :is([data-theme='dark'] .rm-lzs,.rm-lzs[data-dark='true']) .lzs-lens{background:rgba(26,26,30,.92)}
        .lzs-glyph{font:700 8cqw/1 Georgia,"Times New Roman",serif;color:#18181B;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-lzs,.rm-lzs[data-dark='true']) .lzs-glyph{color:#F4F4F5}
        .lzs-cross{position:absolute;inset:0;pointer-events:none}
        .lzs-cross::before,.lzs-cross::after{content:"";position:absolute;background:rgba(224,49,31,.38)}
        .lzs-cross::before{left:50%;top:0;bottom:0;width:1px}
        .lzs-cross::after{top:50%;left:0;right:0;height:1px}
        .lzs-read{position:absolute;right:2.6cqw;top:2.2cqw;font:700 1.8cqw ui-monospace,monospace;color:#E0311F}
        .lzs-ctrl{width:66cqw;display:flex;align-items:center;gap:2cqw}
        .lzs-slider{flex:1;-webkit-appearance:none;appearance:none;height:3px;border-radius:99px;background:rgba(24,24,27,.16);outline:none;cursor:pointer}
        :is([data-theme='dark'] .rm-lzs,.rm-lzs[data-dark='true']) .lzs-slider{background:rgba(255,255,255,.2)}
        .lzs-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:2.8cqw;height:2.8cqw;border-radius:50%;background:#E0311F;border:2px solid #fff;box-shadow:0 2px 8px rgba(224,49,31,.45);cursor:pointer}
        .lzs-stops{display:flex;gap:1.2cqw}
        .lzs-stops button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.7cqw 1.6cqw;border-radius:99px;font:600 1.55cqw ui-monospace,monospace;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-lzs,.rm-lzs[data-dark='true']) .lzs-stops button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .lzs-stops button[aria-pressed='true']{background:#E0311F;color:#fff;border-color:#E0311F}
      `}</style>

      <div className="lzs-stage">
        <div
          className="lzs-halftone"
          style={{ transform: `scale(${0.85 + zoom * 0.25})` }}
          aria-hidden
        />
        <div className="lzs-lens">
          <div className="lzs-cross" aria-hidden />
          <span
            className="lzs-glyph"
            style={{ transform: `scale(${0.68 + zoom * 0.36})` }}
          >
            Ag
          </span>
        </div>
        <span className="lzs-read">{zoom.toFixed(1)}×</span>
      </div>

      <div className="lzs-ctrl">
        <input
          type="range"
          min={1}
          max={3}
          step={0.1}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          aria-label={lang === "zh" ? "放大倍率" : "Loupe zoom"}
          className="lzs-slider"
        />
        <div className="lzs-stops">
          {STOPS.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={Math.abs(zoom - s) < 0.06}
              onClick={() => setZoom(s)}
            >
              {s}×
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
