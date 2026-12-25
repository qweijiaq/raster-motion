"use client";
import { useAfter } from "./wave-input";
import React, { useState } from "react";

export function HourglassSandTimerDemo({
  lang = "zh",
  sceneId = "amber",
  duration = 620,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const sand = sceneId === "vermilion" ? "#E0311F" : "#D97706";
  const ms = reducedMotion
    ? 0
    : Math.max(
        120,
        Math.round((duration * 100) / Math.max(50, speed) / speedScale),
      );
  const [phase, setPhase] = useState<"idle" | "turn" | "run">("idle");
  const [progress, set] = useState(1);
  const after = useAfter();
  function flip() {
    if (phase === "turn") return;
    setPhase("turn");
    after(() => {
      set(0);
      setPhase("run");
    }, ms);
  }
  React.useEffect(() => {
    if (phase !== "run") return;
    const start = performance.now();
    const timer = window.setInterval(
      () => {
        const p = Math.min(1, (performance.now() - start) / 5000);
        set(p);
        if (p === 1) setPhase("idle");
      },
      reducedMotion ? 250 : 40,
    );
    return () => window.clearInterval(timer);
  }, [phase, reducedMotion]);
  const height = Math.sqrt(1 - progress) * 41;
  const left = 40 - height * 0.43;
  const top = 58 - height;
  const base = 63 + height;
  const edge = 40 - height * 0.43;
  return (
    <div
      className="rm-hst"
      data-craft="hourglass-sand-timer"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--hst-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-hst{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-hst{background:#111112;color:#F4F4F5}
        .rm-hst *{box-sizing:border-box}
        .hst-glass{width:28cqw;height:40cqw;transition:transform var(--hst-ms) var(--spring);cursor:pointer}
        .hst-btn{min-height:8cqw;appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:640;padding:1cqw 2.8cqw;border-radius:2.35cqw;cursor:pointer}
        [data-theme="dark"] .hst-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-hst *{transition:none!important}}
      .hst-flow{animation:hst-flow .28s linear infinite}.hst-btn{min-width:34cqw}.hst-btn[aria-disabled=true]{background:var(--tone)!important;color:var(--sub)!important;box-shadow:none;cursor:default}@keyframes hst-flow{to{stroke-dashoffset:-10}}
`}</style>
      <div
        className="hst-glass"
        data-phase={phase}
        style={{
          transform: phase === "turn" ? "rotate(180deg)" : "none",
          transitionDuration: phase === "turn" ? ms + "ms" : "0ms",
        }}
        onClick={flip}
      >
        <svg viewBox="0 0 80 120" width="100%" height="100%" aria-hidden>
          <rect x="10" y="6" width="60" height="8" rx="4" fill="var(--ink)" />
          <rect x="10" y="106" width="60" height="8" rx="4" fill="var(--ink)" />
          <path
            d="M18 14 L62 14 L43 58 L43 62 L62 106 L18 106 L37 62 L37 58 Z"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon
            points={`${left},${top} ${80 - left},${top} 40,58`}
            fill={sand}
          />
          <polygon
            points={`22,104 58,104 ${80 - edge},${base} ${edge},${base}`}
            fill={sand}
          />
          {phase === "run" && (
            <line
              x1="40"
              y1="57"
              x2="40"
              y2={base + 1}
              stroke={sand}
              strokeWidth="1.6"
              strokeDasharray="2 3"
              className="hst-flow"
            />
          )}
        </svg>
      </div>
      <button
        type="button"
        className="hst-btn"
        aria-disabled={phase === "turn"}
        onClick={flip}
      >
        {phase === "run"
          ? (cn ? "重新计时" : "Restart") +
            " · " +
            Math.ceil((1 - progress) * 5) +
            "s"
          : cn
            ? "翻转沙漏 · 5 秒"
            : "Turn · 5s"}
      </button>
    </div>
  );
}
