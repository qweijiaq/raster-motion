"use client";
import React, { useState } from "react";

const SKIES = [
  {
    id: "sun",
    zh: "晴朗",
    en: "Clear",
    bg: "linear-gradient(180deg,#DBEAFE,#F8FAFC)",
  },
  {
    id: "rain",
    zh: "阵雨",
    en: "Rain",
    bg: "linear-gradient(180deg,#64748B,#CBD5E1)",
  },
  {
    id: "night",
    zh: "星夜",
    en: "Night",
    bg: "linear-gradient(180deg,#09090B,#27272A)",
  },
];

export function WeatherSkyWindowDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 560,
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
  const ms = reducedMotion
    ? 0
    : Math.max(
        120,
        Math.round((duration * 100) / Math.max(50, speed) / speedScale),
      );
  const [idx, setIdx] = useState(0);
  const s = SKIES[idx];
  void sceneId;

  return (
    <div
      className="rm-wsw"
      data-craft="weather-sky-window"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--wsw-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-wsw{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-wsw{background:#111112;color:#F4F4F5}
        .rm-wsw *{box-sizing:border-box}
        .wsw-arch{position:relative;width:36cqw;height:42cqw;border-radius:18cqw 18cqw 1.6cqw 1.6cqw;border:1.1cqw solid #FFFFFF;box-shadow:0 2cqw 4cqw rgba(0,0,0,.14);overflow:hidden;transition:background var(--wsw-ms) ease}
        .wsw-sun{position:absolute;top:9cqw;left:50%;width:12cqw;height:12cqw;margin-left:-6cqw;border-radius:50%;background:#E0311F;transition:transform var(--wsw-ms) var(--settle),opacity var(--wsw-ms) ease}
        .wsw-moon{position:absolute;top:9cqw;left:50%;width:11cqw;height:11cqw;margin-left:-5.5cqw;border-radius:50%;background:#F4F4F5;transition:transform var(--wsw-ms) var(--settle),opacity var(--wsw-ms) ease}
        .wsw-row{display:flex;gap:1.4cqw}
        .wsw-btn{min-height:8cqw;appearance:none;border:0;background:#FFFFFF;color:#18181B;font:inherit;font-size:2.7cqw;font-weight:620;padding:.85cqw 2.2cqw;border-radius:2.35cqw;cursor:pointer}
        [data-theme="dark"] .wsw-btn{background:#27272A;color:#F4F4F5}
        .wsw-btn.is-on{background:#18181B;color:#FFFFFF;border-color:#18181B}
        [data-theme="dark"] .wsw-btn.is-on{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-wsw *{transition:none!important}}
      .wsw-layer{position:absolute;inset:0;transition:opacity var(--wsw-ms) ease}.rm-wsw .wsw-arch{border:0;box-shadow:var(--lift-shadow)}.wsw-arch svg{animation:wsw-start var(--wsw-ms) ease both}.wsw-arch line{animation:wsw-rain calc(1.25 * var(--wsw-ms)) linear infinite}.wsw-arch .wsw-moon{mask-image:radial-gradient(circle at 73% 32%,transparent 43%,black 44%)}.rm-wsw .wsw-btn{border:0}.rm-wsw .wsw-btn.is-on{background:var(--ink);color:var(--paper)}@keyframes wsw-start{from{opacity:0}}@keyframes wsw-rain{to{stroke-dashoffset:-18}}
`}</style>
      <div className="wsw-arch">
        {SKIES.map((sk) => (
          <div
            key={sk.id}
            className="wsw-layer"
            style={{ background: sk.bg, opacity: s.id === sk.id ? 1 : 0 }}
          />
        ))}
        <div
          className="wsw-sun"
          style={{
            opacity: s.id === "sun" ? 1 : 0,
            transform: s.id === "sun" ? "translateY(0)" : "translateY(10cqw)",
          }}
        />
        <div
          className="wsw-moon"
          style={{
            opacity: s.id === "night" ? 1 : 0,
            transform: s.id === "night" ? "translateY(0)" : "translateY(-8cqw)",
          }}
        />
        {s.id === "rain" && (
          <svg
            viewBox="0 0 100 120"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0 }}
            aria-hidden
          >
            {[20, 36, 52, 68, 82].map((x) => (
              <line
                key={x}
                style={{ animationDelay: -x * 0.018 + "s" }}
                x1={x}
                y1="22"
                x2={x - 10}
                y2="96"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="2"
                strokeDasharray="8 10"
                strokeLinecap="round"
              />
            ))}
          </svg>
        )}
      </div>
      <div className="wsw-row">
        {SKIES.map((sk, i) => (
          <button
            key={sk.id}
            type="button"
            className={`wsw-btn ${idx === i ? "is-on" : ""}`}
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
          >
            {cn ? sk.zh : sk.en}
          </button>
        ))}
      </div>
    </div>
  );
}
