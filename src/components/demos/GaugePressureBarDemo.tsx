"use client";
import React, { useState } from "react";

const LVLS = [28, 62, 88];

export function GaugePressureBarDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 360,
  limit = 75,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  limit?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [val, setVal] = useState(62);
  const [dragging, setDragging] = useState(false);
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const hot = val >= limit;

  function updateFromEvent(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const raw = Math.max(0, Math.min(115, ((e.clientX - r.left) / r.width) * 100));
    const damped =
      raw <= limit
        ? raw
        : limit + ((raw - limit) * 0.65) / (1 + (raw - limit) / 60);
    setVal(Math.round(Math.min(100, damped)));
  }

  return (
    <div
      className="rm-gpb"
      data-craft="gauge-pressure-bar"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {`.rm-gpb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-gpb,.rm-gpb[data-dark='true']){background:#111112;color:#F4F4F5}.gpb-bar{position:relative;width:60cqw;height:5.4cqw;border-radius:99px;background:rgba(24,24,27,.1);overflow:hidden;cursor:ew-resize;touch-action:none}.gpb-fill{height:100%;border-radius:99px;transition:width var(--ms) cubic-bezier(.22,1,.36,1),background-color var(--ms)}.gpb-fill.is-drag{transition:background-color 120ms ease}.gpb-mark{position:absolute;top:0;bottom:0;width:2px;background:#E0311F}.gpb-val{font:700 4.8cqw ui-monospace,monospace;font-variant-numeric:tabular-nums}.gpb-row{display:flex;gap:2cqw}.gpb-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1cqw 2.8cqw;border-radius:99px;font:600 2cqw ui-monospace,monospace;cursor:pointer}.gpb-row button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}`}
      </style>
      <div className="gpb-val" style={{ color: hot ? "#E0311F" : undefined }}>
        {val}%
      </div>
      <div
        className="gpb-bar"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          updateFromEvent(e);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromEvent(e);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <div
          className={"gpb-fill" + (dragging ? " is-drag" : "")}
          style={{
            width: val + "%",
            background: hot ? "#E0311F" : "#18181B",
          }}
        />
        <i className="gpb-mark" style={{ left: limit + "%" }} />
      </div>
      <div className="gpb-row">
        {LVLS.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={Math.abs(val - n) <= 6}
            onClick={() => setVal(n)}
          >
            {n}%
          </button>
        ))}
      </div>
    </div>
  );
}
