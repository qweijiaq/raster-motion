"use client";
import React, { useEffect, useState } from "react";

export function MetronomePendulumDemo({
  lang = "zh",
  sceneId = "classic",
  duration = 500,
  angle = 26,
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
  const cn = lang === "zh";
  const dark = sceneId === "night";
  const [bpm, setBpm] = useState(108);
  const [playing, setPlaying] = useState(true);
  const [side, setSide] = useState(1);

  useEffect(() => {
    if (!playing || reducedMotion) return;
    const interval = Math.max(240, Math.round((60000 / bpm) / speedScale));
    const t = window.setInterval(() => setSide((s) => -s), interval);
    return () => window.clearInterval(t);
  }, [bpm, playing, speedScale, reducedMotion]);

  const swingMs = reducedMotion ? 0 : Math.max(180, Math.round((60000 / bpm) / speedScale));
  void duration;

  return (
    <div className="rm-mtp" data-dark={dark ? "true" : undefined} style={{ "--mtp-ms": swingMs + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-mtp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-mtp[data-dark="true"],[data-theme="dark"] .rm-mtp{background:#111112;color:#F4F4F5}
        .rm-mtp *{box-sizing:border-box}
        .mtp-body{position:relative;width:36cqw;height:40cqw;background:#FFFFFF;clip-path:polygon(24% 0%,76% 0%,100% 100%,0% 100%);border-radius:2cqw;box-shadow:0 2cqw 4cqw rgba(0,0,0,.1);display:flex;align-items:flex-end;justify-content:center;padding-bottom:3cqw}
        .rm-mtp[data-dark="true"] .mtp-body,[data-theme="dark"] .rm-mtp .mtp-body{background:#1E1E20}
        .mtp-arm{position:absolute;bottom:5cqw;left:50%;width:.9cqw;height:33cqw;margin-left:-.45cqw;background:#18181B;border-radius:99px;transform-origin:50% 100%;transition:transform var(--mtp-ms) cubic-bezier(.45,.05,.55,.95)}
        .rm-mtp[data-dark="true"] .mtp-arm,[data-theme="dark"] .rm-mtp .mtp-arm{background:#F4F4F5}
        .mtp-weight{position:absolute;left:50%;width:4.4cqw;height:3cqw;margin-left:-2.2cqw;background:#E0311F;border-radius:.7cqw;box-shadow:0 .4cqw 1cqw rgba(224,49,31,.4);transition:top 180ms ease}
        .mtp-pivot{width:4cqw;height:4cqw;border-radius:50%;background:#E0311F;z-index:3;box-shadow:0 .4cqw 1cqw rgba(0,0,0,.22)}
        .mtp-row{display:flex;align-items:center;gap:2.2cqw}
        .mtp-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.1cqw;font-weight:620;padding:.9cqw 2.4cqw;border-radius:99px;cursor:pointer}
        .rm-mtp[data-dark="true"] .mtp-btn,[data-theme="dark"] .rm-mtp .mtp-btn{background:#F4F4F5;color:#18181B}
        .mtp-bpm{font-size:2.8cqw;font-weight:720;min-width:14cqw;text-align:center}
        .mtp-range{width:30cqw;accent-color:#E0311F;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-mtp *{transition:none!important}}
      `}</style>
      <div className="mtp-body">
        <div
          className="mtp-arm"
          style={{ transform: `rotate(${playing ? side * angle : 0}deg)` }}
        >
          <span className="mtp-weight" style={{ top: `${Math.round(((bpm - 60) / 100) * 62)}%` }} />
        </div>
        <span className="mtp-pivot" />
      </div>
      <div className="mtp-row">
        <button type="button" className="mtp-btn" onClick={() => setPlaying((p) => !p)}>
          {playing ? (cn ? "暂停" : "Pause") : cn ? "摆动" : "Start"}
        </button>
        <div className="mtp-bpm">{bpm} <span style={{ fontSize: "1.9cqw", color: "#8E8E93" }}>BPM</span></div>
      </div>
      <input type="range" className="mtp-range" min={60} max={160} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} aria-label="BPM" />
    </div>
  );
}
