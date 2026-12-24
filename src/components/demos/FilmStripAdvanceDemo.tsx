"use client";
import React, { useState } from "react";

const FRAMES = [
  { no: "34", zh: "晨光", en: "Dawn", c: "#E0311F" },
  { no: "35", zh: "石阶", en: "Steps", c: "#18181B" },
  { no: "36", zh: "湖面", en: "Lake", c: "#2563EB" },
  { no: "37", zh: "电车", en: "Tram", c: "#16A34A" },
];

export function FilmStripAdvanceDemo({
  lang = "zh",
  sceneId = "bw",
  duration = 420,
  travel = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const [idx, setIdx] = useState(0);
  void sceneId;
  void travel;

  return (
    <div className="rm-fsa" style={{ "--fsa-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-fsa{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-fsa{background:#111112;color:#F4F4F5}
        .rm-fsa *{box-sizing:border-box}
        .fsa-strip{width:76cqw;height:30cqw;background:#18181B;border-radius:1.8cqw;overflow:hidden;position:relative;padding:3.4cqw 0;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.18)}
        .fsa-holes{position:absolute;left:0;right:0;height:1.6cqw;background:repeating-linear-gradient(90deg,transparent 0 2.6cqw,#F4F4F5 2.6cqw 4.8cqw,transparent 4.8cqw 6.8cqw)}
        .fsa-holes.top{top:1cqw}
        .fsa-holes.bot{bottom:1cqw}
        .fsa-track{display:flex;gap:3cqw;height:100%;padding:0 18cqw;transition:transform var(--fsa-ms) cubic-bezier(.22,1,.36,1)}
        .fsa-frame{flex:0 0 38cqw;height:100%;border-radius:1cqw;background:#27272A;display:flex;align-items:center;justify-content:space-between;padding:0 3.2cqw;color:#FFFFFF}
        .fsa-dot{width:8cqw;height:8cqw;border-radius:50%}
        .fsa-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.1cqw;font-weight:640;padding:1cqw 2.8cqw;border-radius:99px;cursor:pointer}
        [data-theme="dark"] .fsa-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-fsa *{transition:none!important}}
      `}</style>
      <div className="fsa-strip">
        <div className="fsa-holes top" />
        <div className="fsa-track" style={{ transform: `translateX(${-idx * 41}cqw)` }}>
          {FRAMES.map((f) => (
            <div key={f.no} className="fsa-frame">
              <div>
                <div style={{ fontSize: "1.9cqw", color: "#A1A1AA" }}>EXP {f.no}</div>
                <div style={{ fontSize: "4cqw", fontWeight: 700 }}>{cn ? f.zh : f.en}</div>
              </div>
              <div className="fsa-dot" style={{ background: f.c }} />
            </div>
          ))}
        </div>
        <div className="fsa-holes bot" />
      </div>
      <button type="button" className="fsa-btn" onClick={() => setIdx((i) => (i + 1) % FRAMES.length)}>
        {cn ? `过片 → EXP ${FRAMES[(idx + 1) % FRAMES.length].no}` : `Advance → ${FRAMES[(idx + 1) % FRAMES.length].no}`}
      </button>
    </div>
  );
}
