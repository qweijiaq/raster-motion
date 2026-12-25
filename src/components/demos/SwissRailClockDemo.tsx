"use client";
import React, { useState } from "react";

export function SwissRailClockDemo({
  lang = "zh",
  sceneId = "light",
  duration = 480,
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
  const dark = sceneId === "dark";
  const sec = (
    Math.max(1, (6 * duration) / 480) /
    Math.max(0.1, speedScale) /
    Math.max(0.4, speed / 100)
  ).toFixed(2);
  const [paused, setPaused] = useState(false);
  return (
    <div
      className="rm-src"
      data-craft="swiss-rail-clock"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--src-s": `${sec}s` } as React.CSSProperties}
    >
      <style>{`
        .rm-src{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-src[data-dark="true"],[data-theme="dark"] .rm-src{background:#111112;color:#F4F4F5}
        .rm-src *{box-sizing:border-box}
        .src-dial{width:38cqw;height:38cqw;border-radius:50%;background:#FFFFFF;border:1px solid rgba(0,0,0,.07);box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.15);display:grid;place-items:center}
        .rm-src[data-dark="true"] .src-dial,[data-theme="dark"] .rm-src .src-dial{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .src-sec{transform-origin:60px 60px;animation:src-tick var(--src-s) cubic-bezier(.35,.05,.25,1) infinite}
        .src-dial[data-p="true"] .src-sec{animation-play-state:paused}
        @keyframes src-tick{0%{transform:rotate(0deg)}86%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}
        .src-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.68cqw;font-weight:580;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-src *{animation:none!important}}
      `}</style>
      <div className="src-dial" data-p={paused}>
        <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden>
          {Array.from({ length: 12 }, (_, i) => (
            <rect
              key={i}
              x="58.2"
              y="8"
              width="3.6"
              height={i % 3 === 0 ? "13" : "9"}
              rx="1"
              fill="currentColor"
              transform={`rotate(${i * 30} 60 60)`}
            />
          ))}
          <rect
            x="57.8"
            y="34"
            width="4.4"
            height="30"
            rx="1"
            fill="currentColor"
            transform="rotate(-62 60 60)"
          />
          <rect
            x="58.5"
            y="18"
            width="3"
            height="46"
            rx="1"
            fill="currentColor"
            transform="rotate(42 60 60)"
          />
          <g
            className="src-sec"
            style={{ animationDuration: `${duration ? sec : 6}s` }}
          >
            <line
              x1="60"
              y1="74"
              x2="60"
              y2="24"
              stroke="#E0311F"
              strokeWidth="2"
            />
            <circle cx="60" cy="24" r="4.8" fill="#E0311F" />
          </g>
          <circle cx="60" cy="60" r="3" fill="#E0311F" />
        </svg>
      </div>
      <button
        type="button"
        className="src-btn"
        disabled={reducedMotion}
        aria-pressed={paused}
        onClick={() => setPaused((v) => !v)}
      >
        {reducedMotion
          ? lang === "zh"
            ? "静态时钟"
            : "Still clock"
          : paused
            ? lang === "zh"
              ? "继续走时"
              : "Resume"
            : lang === "zh"
              ? "暂停秒针"
              : "Pause"}
      </button>
    </div>
  );
}
