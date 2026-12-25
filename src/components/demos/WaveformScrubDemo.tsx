"use client";
import React, { useEffect, useRef, useState } from "react";

const BARS = [
  0.34, 0.56, 0.42, 0.78, 0.92, 0.64, 0.48, 0.85, 0.71, 0.38, 0.52, 0.96, 0.68,
  0.44, 0.76, 0.88, 0.58, 0.32, 0.62, 0.84, 0.74, 0.46, 0.9, 0.66, 0.5, 0.36,
  0.72, 0.58, 0.42, 0.68, 0.48, 0.3,
];

export function WaveformScrubDemo({
  lang = "zh",
  sceneId = "light",
  duration = 280,
  amp = 26,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  amp?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));

  const [progress, setProgress] = useState(0.38);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setProgress((p) => {
        const next = p + dt * 0.06;
        return next >= 1 ? 0 : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const totalSec = 200;
  const curSec = Math.round(progress * totalSec);
  const fmt = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const seek = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    setProgress(p);
    setHoverIdx(p * (BARS.length - 1));
  };

  return (
    <div
      className="rm-ws"
      data-craft="waveform-scrub"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-ws{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-ws[data-dark="true"],[data-theme="dark"] .rm-ws{background:#111112;color:#F4F4F5}
        .rm-ws *{box-sizing:border-box}
        .ws-card{width:70cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.4cqw 4.8cqw;box-shadow:var(--lift-shadow);display:flex;flex-direction:column;gap:3.4cqw}
        .rm-ws[data-dark="true"] .ws-card,[data-theme="dark"] .rm-ws .ws-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .ws-head{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
        .ws-meta{display:flex;flex-direction:column;gap:.4cqw}
        .ws-meta strong{font-size:3.36cqw;font-weight:640;letter-spacing:-.01em}
        .ws-meta span{font-size:2.64cqw;opacity:.68;font-weight:520}
        .ws-play{appearance:none;border:0;width:8.6cqw;height:8.6cqw;border-radius:50%;background:#18181B;color:#FFFFFF;display:grid;place-items:center;cursor:pointer;transition:transform 140ms var(--settle),background-color 180ms ease}
        .rm-ws[data-dark="true"] .ws-play,[data-theme="dark"] .rm-ws .ws-play{background:#F4F4F5;color:#111112}
        .ws-play[data-on="true"]{background:#E0311F;color:#FFFFFF}
        .ws-play:active{transform:scale(.9)}
        .ws-bars{position:relative;height:18cqw;display:flex;align-items:center;justify-content:space-between;gap:.75cqw;cursor:ew-resize;touch-action:none}
        .ws-bar{flex:1;border-radius:99px;background:rgba(128,128,128,.22);transform-origin:50% 50%;transition:transform ${ms}ms var(--settle),background-color 140ms ease}
        .ws-bar[data-lit="true"]{background:#18181B}
        .rm-ws[data-dark="true"] .ws-bar[data-lit="true"],[data-theme="dark"] .rm-ws .ws-bar[data-lit="true"]{background:#F4F4F5}
        .ws-bar[data-head="true"]{background:#E0311F}
        .ws-foot{display:flex;justify-content:space-between;font-size:2.68cqw;opacity:.5;font-weight:540}
        @media(prefers-reduced-motion:reduce){.rm-ws *{transition:none!important}}
      `}</style>

      <div className="ws-card">
        <div className="ws-head">
          <div className="ws-meta">
            <strong>
              {lang === "zh" ? "午夜磁带 · 03" : "Tape Study · 03"}
            </strong>
            <span>
              {lang === "zh"
                ? "划过波形拖拽定位"
                : "Glide across waveform to seek"}
            </span>
          </div>
          <button
            type="button"
            className="ws-play"
            data-on={playing}
            aria-label={
              playing
                ? lang === "zh"
                  ? "暂停"
                  : "Pause"
                : lang === "zh"
                  ? "播放"
                  : "Play"
            }
            onClick={() => setPlaying((v) => !v)}
          >
            {playing ? (
              <svg
                width="13"
                height="13"
                viewBox="0 0 13 13"
                fill="currentColor"
                aria-hidden
              >
                <rect x="2.5" y="2" width="3" height="9" rx="1" />
                <rect x="7.5" y="2" width="3" height="9" rx="1" />
              </svg>
            ) : (
              <svg
                width="13"
                height="13"
                viewBox="0 0 13 13"
                fill="currentColor"
                aria-hidden
              >
                <path d="M3.2 2l7.8 4.5-7.8 4.5z" />
              </svg>
            )}
          </button>
        </div>

        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label={
            lang === "zh" ? "音频波形进度" : "Audio waveform position"
          }
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          className="ws-bars"
          onPointerMove={(e) => {
            if (e.buttons === 1) {
              seek(e.clientX);
              return;
            }
            const r = e.currentTarget.getBoundingClientRect();
            const p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
            setHoverIdx(p * (BARS.length - 1));
          }}
          onPointerDown={(e) => {
            if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
            if (e.isTrusted && e.currentTarget.isConnected)
              e.currentTarget.setPointerCapture(e.pointerId);
            seek(e.clientX);
          }}
          onPointerLeave={() => setHoverIdx(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              setProgress((v) => Math.min(1, v + 0.05));
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              setProgress((v) => Math.max(0, v - 0.05));
            }
          }}
        >
          {BARS.map((h, i) => {
            const frac = i / (BARS.length - 1);
            const lit = frac <= progress + 0.005;
            const head = Math.abs(frac - progress) < 0.025;
            let boost = 1;
            if (hoverIdx !== null) {
              const d = (i - hoverIdx) / 2.6;
              boost = 1 + (amp / 100) * Math.exp(-(d * d));
            }
            return (
              <span
                key={i}
                className="ws-bar"
                data-lit={lit}
                data-head={head}
                style={{
                  height: `${Math.round(h * 100)}%`,
                  transform: `scaleY(${boost.toFixed(3)})`,
                }}
              />
            );
          })}
        </div>

        <div className="ws-foot">
          <span>{fmt(curSec)}</span>
          <span>{fmt(totalSec)}</span>
        </div>
      </div>
    </div>
  );
}
