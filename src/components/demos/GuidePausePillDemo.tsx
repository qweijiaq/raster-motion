"use client";
import React, { useEffect, useState } from "react";

export function GuidePausePillDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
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
  const [paused, setPaused] = useState(true);
  const [progress, setProgress] = useState(0.42);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );

  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setProgress((p) => (p >= 1 ? 0 : +(p + 0.04).toFixed(2)));
      }
    }, 160);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion]);

  return (
    <div
      className="rm-gpp"
      data-craft="guide-pause-pill"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={paused ? 1 : 0}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-gpp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-gpp,.rm-gpp[data-dark='true']){background:#111113;color:#F4F4F5}
        .gpp-pill{display:flex;align-items:center;gap:2.6cqw;padding:2cqw 2.4cqw 2cqw 2cqw;border-radius:99px;background:#fff;box-shadow:0 16px 34px -18px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-gpp,.rm-gpp[data-dark='true']) .gpp-pill{background:#1A1A1E;box-shadow:0 18px 36px -18px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.12)}
        .gpp-ring{position:relative;width:8.6cqw;height:8.6cqw;display:grid;place-items:center}
        .gpp-ring svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
        .gpp-ring i{width:2.6cqw;height:2.6cqw;border-radius:3px;background:#E0311F;transition:all 200ms ease}
        .gpp-pill[data-paused="true"] .gpp-ring i{border-radius:50%;transform:scale(.82)}
        .gpp-copy{display:grid;gap:.3cqw;min-width:26cqw}
        .gpp-copy strong{font-size:2.3cqw;font-weight:640}
        .gpp-copy small{font:600 1.5cqw ui-monospace,monospace;color:#71717A}
        .gpp-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.2cqw 2.8cqw;border-radius:99px;font-size:1.85cqw;font-weight:620;cursor:pointer;transition:background var(--ms) ease,transform 160ms ease}
        :is([data-theme='dark'] .rm-gpp,.rm-gpp[data-dark='true']) .gpp-btn{background:#F4F4F5;color:#111113}
        .gpp-btn:active{transform:scale(.95)}
      `}</style>

      <div className="gpp-pill" data-paused={paused}>
        <div className="gpp-ring" aria-hidden>
          <svg viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" opacity=".12" strokeWidth="3" />
            <circle
              cx="20"
              cy="20"
              r="17"
              fill="none"
              stroke="#E0311F"
              strokeWidth="3"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - progress}
              style={{ transition: "stroke-dashoffset 160ms linear" }}
            />
          </svg>
          <i />
        </div>
        <div className="gpp-copy">
          <strong>{paused ? (lang === "zh" ? "引导已暂停" : "Guide paused") : lang === "zh" ? "正在自动演示" : "Playing guide"}</strong>
          <small>{Math.round(progress * 100)}% · STEP 02/04</small>
        </div>
        <button type="button" className="gpp-btn" onClick={() => setPaused((v) => !v)}>
          {paused ? (lang === "zh" ? "继续" : "Resume") : lang === "zh" ? "暂停" : "Pause"}
        </button>
      </div>
    </div>
  );
}
