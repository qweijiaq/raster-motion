"use client";
import React, { useRef, useState } from "react";

const VALS = [0, 12, 24, 36, 48];

export function VernierZeroSlideDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 360,
  step = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  step?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [mm, setMm] = useState(24);
  const [dragging, setDragging] = useState(false);
  const rulerRef = useRef<HTMLDivElement>(null);
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  function updateFromPointer(e: React.PointerEvent<HTMLDivElement>) {
    const el = rulerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const usable = r.width * 0.84;
    const left = r.left + r.width * 0.08;
    const ratio = Math.max(0, Math.min(1, (e.clientX - left) / usable));
    setMm(Math.round(ratio * 480) / 10);
  }

  const pct = 8 + (mm / 48) * 84;
  const closestIdx = VALS.reduce(
    (best, v, i) => (Math.abs(v - mm) < Math.abs(VALS[best] - mm) ? i : best),
    0,
  );

  return (
    <div
      className="rm-vzs"
      data-craft="vernier-zero-slide"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms", "--tick-gap": step + "px" } as React.CSSProperties}
    >
      <style>
        {`.rm-vzs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-vzs,.rm-vzs[data-dark='true']){background:#111112;color:#F4F4F5}.vzs-ruler{position:relative;width:64cqw;height:14.5cqw;background:#fff;border:1px solid rgba(24,24,27,.16);border-radius:1.4cqw;display:flex;align-items:flex-end;justify-content:space-between;padding:0 5.1cqw;cursor:ew-resize;touch-action:none;box-shadow:0 8px 18px -12px rgba(0,0,0,.16)}.vzs-tick{width:1px;background:#18181B}.vzs-pin{position:absolute;top:-1.8cqw;bottom:-1.8cqw;width:2px;background:#E0311F;transform:translateX(-50%);transition:left var(--ms) cubic-bezier(.22,1,.36,1)}.vzs-pin::before{content:"";position:absolute;top:-1.1cqw;left:50%;width:2.2cqw;height:2.2cqw;border-radius:50%;background:#E0311F;transform:translateX(-50%)}.vzs-pin.is-drag{transition:none}.vzs-val{font:700 4.2cqw ui-monospace,monospace;font-variant-numeric:tabular-nums;color:#E0311F}.vzs-row{display:flex;gap:1.8cqw}.vzs-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:1cqw 2.4cqw;border-radius:99px;font:600 2cqw ui-monospace,monospace;cursor:pointer}.vzs-row button[aria-pressed='true']{background:#18181B;border-color:#18181B;color:#fff}`}
      </style>
      <div
        ref={rulerRef}
        className="vzs-ruler"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          updateFromPointer(e);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromPointer(e);
        }}
        onPointerUp={() => {
          setDragging(false);
          setMm((v) => Math.round(v));
        }}
        onPointerCancel={() => setDragging(false)}
      >
        {Array.from({ length: 17 }, (_, i) => (
          <i
            key={i}
            className="vzs-tick"
            style={{
              height: i % 4 === 0 ? "8.2cqw" : i % 2 === 0 ? "5.2cqw" : "3cqw",
              opacity: i % 4 === 0 ? 1 : 0.45,
            }}
          />
        ))}
        <span
          className={"vzs-pin" + (dragging ? " is-drag" : "")}
          style={{ left: `${pct}%` }}
        />
      </div>
      <div className="vzs-val">{mm.toFixed(dragging ? 1 : 0)} mm</div>
      <div className="vzs-row">
        {VALS.map((v, i) => (
          <button
            key={v}
            type="button"
            aria-pressed={i === closestIdx}
            onClick={() => setMm(v)}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
