"use client";
import React, { useState } from "react";

const STATIONS = [
  { id: "hb", name: "Zürich HB", line: "S3 · S5", x: 14, y: 52, min: "00 min" },
  { id: "st", name: "Stadelhofen", line: "S6 · S7", x: 38, y: 34, min: "04 min" },
  { id: "oe", name: "Oerlikon", line: "S2 · S8", x: 64, y: 34, min: "09 min" },
  { id: "ap", name: "Flughafen", line: "IC1 · IR", x: 86, y: 20, min: "14 min" },
];

export function MetroMapPinDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 460,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(1);
  const ms = reducedMotion ? 0 : Math.max(140, Math.round(duration / speedScale));
  const cur = STATIONS[idx];

  return (
    <div
      className="rm-mmp"
      data-craft="metro-map-pin"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-mmp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-mmp,.rm-mmp[data-dark='true']){background:#111113;color:#F4F4F5}
        .mmp-card{width:70cqw;padding:3cqw;border-radius:1.8cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;gap:1.8cqw}
        :is([data-theme='dark'] .rm-mmp,.rm-mmp[data-dark='true']) .mmp-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .mmp-head{display:flex;justify-content:space-between;align-items:baseline}
        .mmp-head small{font:650 1.4cqw ui-monospace,monospace;letter-spacing:.08em;color:#E0311F}
        .mmp-head strong{font-size:2.5cqw;letter-spacing:-.02em}
        .mmp-head span{font:600 1.6cqw ui-monospace,monospace;color:#71717A}
        .mmp-svg{width:100%;height:auto;overflow:visible}
        .mmp-pin{transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .mmp-row{display:flex;gap:1.2cqw;flex-wrap:wrap;justify-content:center}
        .mmp-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.8cqw 1.9cqw;border-radius:99px;font-size:1.65cqw;font-weight:600;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-mmp,.rm-mmp[data-dark='true']) .mmp-row button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .mmp-row button[aria-pressed='true']{background:#E0311F;border-color:#E0311F;color:#fff}
      `}</style>

      <div className="mmp-card">
        <div className="mmp-head">
          <div>
            <small>{cur.line} · INTERCHANGE</small>
            <h4><strong>{cur.name}</strong></h4>
          </div>
          <span>{cur.min}</span>
        </div>

        <svg viewBox="0 0 100 66" className="mmp-svg" aria-label="Swiss transit line">
          <path d="M 14 52 L 38 52 L 64 34" fill="none" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity=".32" />
          <path d="M 14 52 L 38 34 L 64 34 L 86 20" fill="none" stroke="#E0311F" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          {STATIONS.map((s, i) => (
            <g key={s.id} style={{ cursor: "pointer" }} onClick={() => setIdx(i)}>
              <circle cx={s.x} cy={s.y} r={i === idx ? 4.4 : 3.2} fill="var(--bg-canvas, #fff)" stroke={i === idx ? "#E0311F" : "currentColor"} strokeWidth="2" />
              <text x={s.x} y={s.y + 11} textAnchor="middle" fontSize="4.1" fontWeight={i === idx ? "700" : "500"} fill="currentColor" opacity={i === idx ? 1 : 0.6}>
                {s.name.split(" ")[0]}
              </text>
            </g>
          ))}
          <g className="mmp-pin" style={{ transform: `translate(${cur.x}px, ${cur.y}px)` }}>
            <circle r="8.2" fill="rgba(224,49,31,.2)" />
            <circle r="3.6" fill="#E0311F" />
          </g>
        </svg>
      </div>

      <div className="mmp-row">
        {STATIONS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            0{i + 1} · {s.name.split(" ")[0]}
          </button>
        ))}
      </div>
    </div>
  );
}
