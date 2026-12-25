"use client";
import React, { useRef, useState } from "react";

export function VernierScaleSliderDemo({
  lang = "zh",
  sceneId = "light",
  duration = 280,
  elastic = 10,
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
    : Math.max(100, Math.round(duration / speedScale));
  const [val, setVal] = useState(50);
  const [drag, setDrag] = useState(false);
  const startRef = useRef<{ x: number; v: number } | null>(null);
  const ticks = 41;
  const shift = ((50 - val) / 100) * 60;
  return (
    <div
      className="rm-vss"
      data-craft="vernier-scale-slider"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-vss{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-vss[data-dark="true"],[data-theme="dark"] .rm-vss{background:#111112;color:#F4F4F5}
        .rm-vss *{box-sizing:border-box}
        .vss-read{font-size:6.2cqw;font-weight:680;letter-spacing:-.03em}
        .vss-read small{font-size:2.96cqw;opacity:.45;margin-left:.6cqw}
        .vss-win{position:relative;width:66cqw;height:14cqw;background:#FFFFFF;border-radius:3cqw;overflow:hidden;box-shadow:0 2cqw 4.2cqw -1.6cqw rgba(0,0,0,.1);cursor:ew-resize;touch-action:none;display:flex;align-items:center;justify-content:center}
        .rm-vss[data-dark="true"] .vss-win,[data-theme="dark"] .rm-vss .vss-win{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .vss-ruler{display:flex;align-items:center;justify-content:space-between;width:60cqw;flex:none;transition:transform ${ms}ms var(--settle)}
        .vss-tick{width:1.6px;background:currentColor;border-radius:99px;opacity:.26}
        .vss-needle{position:absolute;top:1.4cqw;bottom:1.4cqw;left:50%;width:2px;margin-left:-1px;background:#E0311F;border-radius:99px;pointer-events:none}
        .vss-stops{display:flex;gap:1cqw}
        .vss-stops button{appearance:none;min-height:7.35cqw;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-vss *{transition:none!important}}
      `}</style>
      <div className="vss-read" aria-live="polite">
        {Math.round(val)}
        <small>mm</small>
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label={lang === "zh" ? "游标精调" : "Vernier slider"}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(val)}
        className="vss-win"
        onPointerDown={(e) => {
          if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
          if (e.isTrusted && e.currentTarget.isConnected)
            e.currentTarget.setPointerCapture(e.pointerId);
          startRef.current = { x: e.clientX, v: val };
          setDrag(true);
        }}
        onPointerMove={(e) => {
          const s = startRef.current;
          if (!s) return;
          setVal(
            Math.max(
              0,
              Math.min(100, s.v + (s.x - e.clientX) * (0.45 + elastic * 0.005)),
            ),
          );
        }}
        onPointerUp={() => {
          startRef.current = null;
          setDrag(false);
        }}
        onPointerCancel={() => {
          startRef.current = null;
          setDrag(false);
        }}
      >
        <div
          className="vss-ruler"
          style={{
            transform: `translateX(${shift.toFixed(2)}cqw)`,
            transition: drag ? "none" : undefined,
          }}
        >
          {Array.from({ length: ticks }, (_, i) => (
            <span
              key={i}
              className="vss-tick"
              style={{
                height: i % 5 === 0 ? "6cqw" : "3cqw",
                opacity: i % 5 === 0 ? 0.65 : 0.25,
              }}
            />
          ))}
        </div>
        <span className="vss-needle" aria-hidden />
      </div>
      <div className="vss-stops">
        {[15, 50, 85].map((n) => (
          <button key={n} type="button" onClick={() => setVal(n)}>
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
