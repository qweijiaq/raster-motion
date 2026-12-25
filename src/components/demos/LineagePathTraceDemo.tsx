"use client";
import React, { useState } from "react";

const ROOT = { x: 18, y: 40, name: "苏轼", life: "1037–1101" };

const TARGETS = [
  {
    id: "htj",
    n: "黄庭坚",
    rel: "师承 · 苏门四学士",
    hop: "1 跳直连",
    x: 56,
    y: 22,
    mid: { x: 38, y: 20 },
  },
  {
    id: "qg",
    n: "秦观",
    rel: "同门 · 词派互酬",
    hop: "2 跳经由黄庭坚",
    x: 84,
    y: 42,
    mid: { x: 70, y: 31 },
  },
  {
    id: "oyx",
    n: "欧阳修",
    rel: "举荐 · 嘉祐二年主考",
    hop: "1 跳溯源",
    x: 62,
    y: 62,
    mid: { x: 36, y: 60 },
  },
];

export function LineagePathTraceDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 480,
  glow = 7,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  glow?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const ms = reducedMotion ? 0 : Math.max(140, Math.round(duration / speedScale));
  const cur = TARGETS[idx];
  const rMain = Math.max(4.6, glow * 0.78);

  return (
    <div
      className="rm-lpt"
      data-craft="lineage-path-trace"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-lpt{container-type:inline-size;position:relative;width:100%;aspect-ratio:4/3;background:radial-gradient(circle at 22% 45%,#1d1d24 0%,#101013 60%,#0a0a0c 100%);color:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:3.4cqw 4.6cqw 3.4cqw;gap:1.4cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;overflow:hidden}
        .lpt-top{width:100%;display:flex;justify-content:space-between;align-items:center;font:600 1.55cqw ui-monospace,monospace;letter-spacing:.08em;color:rgba(244,244,245,.48)}
        .lpt-top b{color:#E0311F;font-weight:700}
        .lpt-svg{width:76cqw;max-height:46cqw;height:auto;overflow:visible}
        .lpt-beam{transition:stroke-dashoffset var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}
        .lpt-node{cursor:pointer;transition:opacity var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .lpt-ring{transform-box:fill-box;transform-origin:center;transition:transform var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}
        .lpt-card{width:100%;display:flex;justify-content:space-between;align-items:center;padding:1.8cqw 2.4cqw;border-radius:1.2cqw;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);font-size:1.95cqw}
        .lpt-card strong{color:#F4F4F5;font-weight:640}
        .lpt-card small{font:550 1.65cqw ui-monospace,monospace;color:rgba(244,244,245,.56)}
        .lpt-row{display:flex;gap:1.8cqw;flex-wrap:wrap;justify-content:center}
        .lpt-row button{appearance:none;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.03);color:rgba(244,244,245,.82);padding:.95cqw 2.4cqw;border-radius:99px;font-size:1.85cqw;font-weight:600;cursor:pointer;transition:background var(--ms) ease,border-color var(--ms) ease,color var(--ms) ease,transform 160ms ease}
        .lpt-row button:active{transform:scale(.95)}
        .lpt-row button[aria-pressed='true']{background:#E0311F;border-color:#E0311F;color:#fff}
      `}</style>

      <div className="lpt-top">
        <span>CONSTELLATION · {ROOT.life}</span>
        <b>{cur.hop}</b>
      </div>

      <svg viewBox="0 0 100 80" className="lpt-svg" aria-label="人物关系寻路图">
        {/* subtle coordinate grid */}
        <g stroke="rgba(255,255,255,.06)" strokeWidth="0.35">
          <line x1="6" y1="22" x2="94" y2="22" strokeDasharray="1.5 2" />
          <line x1="6" y1="40" x2="94" y2="40" strokeDasharray="1.5 2" />
          <line x1="6" y1="62" x2="94" y2="62" strokeDasharray="1.5 2" />
          <line x1="18" y1="8" x2="18" y2="70" strokeDasharray="1.5 2" />
          <line x1="56" y1="8" x2="56" y2="70" strokeDasharray="1.5 2" />
        </g>

        {/* background ghost edges */}
        {TARGETS.map((t) => {
          const d = `M ${ROOT.x} ${ROOT.y} Q ${t.mid.x} ${t.mid.y} ${t.x} ${t.y}`;
          return (
            <path
              key={"g-" + t.id}
              d={d}
              fill="none"
              stroke="rgba(255,255,255,.15)"
              strokeWidth="0.8"
            />
          );
        })}

        {/* animated glowing route beam */}
        {TARGETS.map((t, i) => {
          const on = i === idx;
          const d = `M ${ROOT.x} ${ROOT.y} Q ${t.mid.x} ${t.mid.y} ${t.x} ${t.y}`;
          return (
            <path
              key={"b-" + t.id}
              d={d}
              fill="none"
              stroke="#E0311F"
              strokeWidth="1.9"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={on ? 0 : 1}
              opacity={on ? 1 : 0}
              className="lpt-beam"
            />
          );
        })}

        {/* Root node */}
        <g>
          <circle cx={ROOT.x} cy={ROOT.y} r={rMain + 3} fill="rgba(244,244,245,.12)" />
          <circle cx={ROOT.x} cy={ROOT.y} r={rMain * 0.9} fill="#F4F4F5" />
          <text x={ROOT.x} y={ROOT.y + 12.2} textAnchor="middle" fontSize="4.9" fontWeight="650" fill="#F4F4F5">
            {ROOT.name}
          </text>
        </g>

        {/* Target nodes */}
        {TARGETS.map((t, i) => {
          const on = i === idx;
          return (
            <g
              key={t.id}
              className="lpt-node"
              opacity={on ? 1 : 0.48}
              onClick={() => setIdx(i)}
            >
              <circle
                cx={t.x}
                cy={t.y}
                r={rMain + 3.2}
                fill="none"
                stroke="#E0311F"
                strokeWidth="0.9"
                className="lpt-ring"
                opacity={on ? 0.65 : 0}
                style={{ transform: on ? "scale(1.15)" : "scale(0.6)" }}
              />
              <circle
                cx={t.x}
                cy={t.y}
                r={on ? rMain * 0.85 : 3.6}
                fill={on ? "#E0311F" : "#71717A"}
              />
              <text
                x={t.x}
                y={t.y + 13.6}
                textAnchor="middle"
                fontSize="4.4"
                fontWeight={on ? "650" : "500"}
                fill="#F4F4F5"
              >
                {t.n}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="lpt-card">
        <strong>
          {ROOT.name} → {cur.n}
        </strong>
        <small>{cur.rel}</small>
      </div>

      <div className="lpt-row" role="group" aria-label={lang === "zh" ? "目标人物" : "Target node"}>
        {TARGETS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            {t.n}
          </button>
        ))}
      </div>
    </div>
  );
}
