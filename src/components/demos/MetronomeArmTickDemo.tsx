"use client";
import React, { useEffect, useState } from "react";

const BPMS = [60, 90, 120];

export function MetronomeArmTickDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 420,
  angle = 24,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [side, setSide] = useState(1);
  const [bpm, setBpm] = useState(90);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || reducedMotion) return;
    const period = Math.max(220, Math.round((60000 / bpm) / speedScale));
    const id = window.setInterval(() => setSide((s) => -s), period);
    return () => window.clearInterval(id);
  }, [running, bpm, speedScale, reducedMotion]);

  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round((running ? 60000 / bpm : duration) / speedScale));
  const weightTop = 3 + (120 - bpm) * 0.14;

  return (
    <div
      className="rm-mat"
      data-craft="metronome-arm-tick"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {`.rm-mat{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-mat,.rm-mat[data-dark='true']){background:#111112}.mat-body{position:relative;width:24cqw;height:30cqw;background:#18181B;clip-path:polygon(24% 0,76% 0,100% 100%,0 100%);border-radius:1.4cqw;display:flex;justify-content:center}.mat-arm{position:absolute;bottom:4cqw;width:1.1cqw;height:24cqw;background:#D4D4D8;border-radius:99px;transform-origin:50% 100%;transition:transform var(--ms) cubic-bezier(.34,1.2,.64,1)}.mat-wt{position:absolute;left:-1.9cqw;width:4.9cqw;height:3.6cqw;border-radius:.8cqw;background:#E0311F;transition:top 240ms cubic-bezier(.22,1,.36,1)}.mat-controls{display:flex;align-items:center;gap:1.8cqw}.mat-bpm{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.9cqw 2.2cqw;border-radius:99px;font:600 1.8cqw ui-monospace,monospace;cursor:pointer}.mat-bpm[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}.mat-btn{appearance:none;border:0;background:#E0311F;color:#fff;padding:1cqw 3cqw;border-radius:99px;font-size:2cqw;font-weight:620;cursor:pointer}`}
      </style>
      <div className="mat-body">
        <div
          className="mat-arm"
          style={{ transform: `rotate(${side * angle}deg)` }}
        >
          <span className="mat-wt" style={{ top: `${weightTop}cqw` }} />
        </div>
      </div>
      <div className="mat-controls">
        {BPMS.map((v) => (
          <button
            key={v}
            type="button"
            className="mat-bpm"
            aria-pressed={bpm === v}
            onClick={() => setBpm(v)}
          >
            {v}
          </button>
        ))}
        <button
          type="button"
          className="mat-btn"
          onClick={() => {
            setSide((s) => -s);
            setRunning((r) => !r);
          }}
        >
          {lang === "zh" ? (running ? "暂停" : "开始") : running ? "Stop" : "Tick"}
        </button>
      </div>
    </div>
  );
}
