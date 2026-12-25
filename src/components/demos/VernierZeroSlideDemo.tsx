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
      <style>{`
        .rm-vzs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-vzs,.rm-vzs[data-dark='true']){background:#111113;color:#F4F4F5}
        .vzs-read{display:flex;align-items:baseline;gap:1.4cqw}
        .vzs-read b{font:700 5cqw/1 ui-monospace,monospace;letter-spacing:-.04em;color:#E0311F}
        .vzs-read small{font:650 1.8cqw ui-monospace,monospace;color:#71717A}
        .vzs-ruler{position:relative;width:70cqw;height:16cqw;background:linear-gradient(180deg,#ffffff 0%,#f0f0f2 100%);border:1px solid rgba(24,24,27,.14);border-radius:1.6cqw;display:flex;align-items:flex-end;justify-content:space-between;padding:0 5.6cqw;cursor:ew-resize;touch-action:none;box-shadow:0 16px 30px -18px rgba(0,0,0,.22),inset 0 1px 0 rgba(255,255,255,.8)}
        :is([data-theme='dark'] .rm-vzs,.rm-vzs[data-dark='true']) .vzs-ruler{background:linear-gradient(180deg,#27272c 0%,#1a1a1e 100%);border-color:rgba(255,255,255,.14);box-shadow:0 18px 34px -18px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.14)}
        .vzs-tick{position:relative;width:1px;background:currentColor}
        .vzs-tick span{position:absolute;top:-2.8cqw;left:50%;transform:translateX(-50%);font:600 1.35cqw ui-monospace,monospace;opacity:.62}
        .vzs-jaw{position:absolute;top:-2.2cqw;bottom:-2.2cqw;width:1.8cqw;transform:translateX(-50%);pointer-events:none;transition:left var(--ms) cubic-bezier(.22,1,.36,1)}
        .vzs-jaw.is-drag{transition:none}
        .vzs-jaw i{position:absolute;left:50%;top:0;bottom:0;width:2px;background:#E0311F;transform:translateX(-50%)}
        .vzs-jaw b{position:absolute;top:-1.2cqw;left:50%;transform:translateX(-50%);width:2.8cqw;height:2.8cqw;border-radius:50%;background:#E0311F;border:2px solid #fff;box-shadow:0 3px 10px rgba(224,49,31,.5)}
        .vzs-row{display:flex;gap:1.5cqw}
        .vzs-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.9cqw 2.4cqw;border-radius:99px;font:650 1.75cqw ui-monospace,monospace;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-vzs,.rm-vzs[data-dark='true']) .vzs-row button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .vzs-row button[aria-pressed='true']{background:#18181B;border-color:#18181B;color:#fff}
        :is([data-theme='dark'] .rm-vzs,.rm-vzs[data-dark='true']) .vzs-row button[aria-pressed='true']{background:#F4F4F5;border-color:#F4F4F5;color:#111113}
      `}</style>

      <div className="vzs-read">
        <b>{mm.toFixed(dragging ? 1 : 0)}</b>
        <small>mm · VERNIER 0.1</small>
      </div>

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
          >
            {i % 4 === 0 && <span>{i * 3}</span>}
          </i>
        ))}
        <div
          className={"vzs-jaw" + (dragging ? " is-drag" : "")}
          style={{ left: `${pct}%` }}
          aria-hidden
        >
          <i />
          <b />
        </div>
      </div>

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
