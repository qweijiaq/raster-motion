"use client";
import React, { useRef, useState } from "react";

const BARS = [28, 44, 62, 38, 78, 92, 54, 68, 48, 84, 58, 42, 74, 88, 52, 36, 66, 72, 46, 30];

export function LinePlayerBarDemo({
  lang = "zh",
  sceneId = "light",
  duration = 280,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [ratio, setRatio] = useState(0.42);
  const [playing, setPlaying] = useState(false);
  const [dragging, setDragging] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );

  const sec = Math.round(ratio * 196);
  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  function scrub(e: React.PointerEvent<HTMLDivElement>) {
    const el = railRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setRatio(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)));
  }

  return (
    <div
      className="rm-lpb"
      data-craft="line-player-bar"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={playing ? 1 : 0}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-lpb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-lpb,.rm-lpb[data-dark='true']){background:#111113;color:#F4F4F5}
        .lpb-card{width:70cqw;padding:3.4cqw 3.8cqw;border-radius:2cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;gap:2.2cqw}
        :is([data-theme='dark'] .rm-lpb,.rm-lpb[data-dark='true']) .lpb-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .lpb-head{display:flex;align-items:center;gap:2.2cqw}
        .lpb-play{appearance:none;border:0;width:7.2cqw;height:7.2cqw;border-radius:50%;background:#18181B;color:#fff;display:grid;place-items:center;cursor:pointer;flex:none;transition:background var(--ms) ease,transform 160ms ease}
        :is([data-theme='dark'] .rm-lpb,.rm-lpb[data-dark='true']) .lpb-play{background:#F4F4F5;color:#111113}
        .lpb-play[aria-pressed='true']{background:#E0311F;color:#fff}
        .lpb-play:active{transform:scale(.94)}
        .lpb-info{display:grid;gap:.3cqw;flex:1}
        .lpb-info strong{font-size:2.3cqw}
        .lpb-info small{font:550 1.45cqw ui-monospace,monospace;color:#71717A}
        .lpb-time{font:700 1.85cqw ui-monospace,monospace;color:#E0311F}
        .lpb-rail{position:relative;height:9cqw;display:flex;align-items:center;justify-content:space-between;gap:.9cqw;cursor:ew-resize;touch-action:none}
        .lpb-bar{flex:1;border-radius:99px;background:rgba(24,24,27,.14);transition:background 160ms ease,transform 200ms ease}
        :is([data-theme='dark'] .rm-lpb,.rm-lpb[data-dark='true']) .lpb-bar{background:rgba(255,255,255,.16)}
        .lpb-bar.is-on{background:#E0311F}
        .lpb-head-line{position:absolute;top:0;bottom:0;width:2px;background:#E0311F;pointer-events:none;border-radius:99px;transition:left 120ms linear}
        .lpb-head-line.is-drag{transition:none}
      `}</style>

      <div className="lpb-card">
        <div className="lpb-head">
          <button
            type="button"
            className="lpb-play"
            aria-pressed={playing}
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? "❚❚" : "▶"}
          </button>
          <div className="lpb-info">
            <strong>{lang === "zh" ? "雨声与钢笔 · 录音 04" : "Rain & Pen · Tape 04"}</strong>
            <small>48kHz · MONO · {lang === "zh" ? "拖动波形定位" : "Drag to scrub"}</small>
          </div>
          <span className="lpb-time">{fmt(sec)}</span>
        </div>

        <div
          ref={railRef}
          className="lpb-rail"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            scrub(e);
          }}
          onPointerMove={(e) => {
            if (dragging) scrub(e);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
        >
          {BARS.map((h, i) => {
            const pos = i / (BARS.length - 1);
            const on = pos <= ratio;
            return (
              <i
                key={i}
                className={"lpb-bar" + (on ? " is-on" : "")}
                style={{ height: `${h}%` }}
              />
            );
          })}
          <b
            className={"lpb-head-line" + (dragging ? " is-drag" : "")}
            style={{ left: `${ratio * 100}%` }}
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}
