"use client";
import React, { useState } from "react";

const SLOTS = [
  { id: 0, col: 0, row: 0, spanC: 2, spanR: 1, label: "A1–B1 · 2×1" },
  { id: 1, col: 2, row: 0, spanC: 1, spanR: 2, label: "C1–C2 · 1×2" },
  { id: 2, col: 0, row: 1, spanC: 1, spanR: 1, label: "A2 · 1×1" },
  { id: 3, col: 1, row: 1, spanC: 1, spanR: 1, label: "B2 · 1×1" },
];

export function GridModuleSnapDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 380,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const cur = SLOTS[idx];

  const colW = 100 / 3;
  const rowH = 50;

  return (
    <div
      className="rm-gms"
      data-craft="grid-module-snap"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-gms{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.4cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-gms,.rm-gms[data-dark='true']){background:#111113;color:#F4F4F5}
        .gms-head{width:68cqw;display:flex;justify-content:space-between;align-items:baseline;font:600 1.55cqw ui-monospace,monospace;letter-spacing:.08em;color:#71717A}
        .gms-head strong{color:#E0311F}
        .gms-board{position:relative;width:68cqw;height:36cqw;padding:2cqw;border-radius:1.8cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-gms,.rm-gms[data-dark='true']) .gms-board{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.1)}
        .gms-grid{position:relative;width:100%;height:100%;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:1.6cqw}
        .gms-cell{appearance:none;border:1px dashed rgba(24,24,27,.18);border-radius:1cqw;background:rgba(24,24,27,.025);cursor:pointer;display:flex;align-items:flex-end;justify-content:flex-start;padding:1.2cqw;font:600 1.3cqw ui-monospace,monospace;color:#A1A1AA;transition:border-color 180ms ease,background 180ms ease}
        :is([data-theme='dark'] .rm-gms,.rm-gms[data-dark='true']) .gms-cell{border-color:rgba(255,255,255,.14);background:rgba(255,255,255,.02)}
        .gms-cell:hover{border-color:rgba(224,49,31,.45);background:rgba(224,49,31,.04)}
        .gms-snap{position:absolute;border-radius:1.2cqw;background:linear-gradient(135deg,#E0311F 0%,#C82615 100%);color:#fff;padding:1.6cqw 2cqw;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none;box-shadow:0 14px 26px -12px rgba(224,49,31,.58),inset 0 1px 0 rgba(255,255,255,.26);transition:left var(--ms) cubic-bezier(.22,1,.36,1),top var(--ms) cubic-bezier(.22,1,.36,1),width var(--ms) cubic-bezier(.22,1,.36,1),height var(--ms) cubic-bezier(.22,1,.36,1)}
        .gms-snap small{font:650 1.3cqw ui-monospace,monospace;letter-spacing:.08em;opacity:.85}
        .gms-snap b{font-size:2.4cqw;letter-spacing:-.02em}
        .gms-guide-x,.gms-guide-y{position:absolute;pointer-events:none;opacity:.55;transition:all var(--ms) cubic-bezier(.22,1,.36,1)}
        .gms-guide-x{left:0;right:0;height:1px;border-top:1px dashed #E0311F}
        .gms-guide-y{top:0;bottom:0;width:1px;border-left:1px dashed #E0311F}
        .gms-row{display:flex;gap:1.4cqw;flex-wrap:wrap;justify-content:center}
        .gms-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.85cqw 2.2cqw;border-radius:99px;font:600 1.65cqw ui-monospace,monospace;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-gms,.rm-gms[data-dark='true']) .gms-row button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .gms-row button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-gms,.rm-gms[data-dark='true']) .gms-row button[aria-pressed='true']{background:#F4F4F5;color:#111113;border-color:#F4F4F5}
      `}</style>

      <div className="gms-head">
        <span>3×2 MODULAR SNAP GRID</span>
        <strong>{cur.label}</strong>
      </div>

      <div className="gms-board">
        <div className="gms-grid">
          {["A1", "B1", "C1", "A2", "B2", "C2"].map((name, i) => (
            <button
              key={name}
              type="button"
              className="gms-cell"
              onClick={() => {
                if (i === 0 || i === 1) setIdx(0);
                else if (i === 2 || i === 5) setIdx(1);
                else if (i === 3) setIdx(2);
                else setIdx(3);
              }}
            >
              {name}
            </button>
          ))}

          <i
            className="gms-guide-x"
            style={{ top: `${cur.row * rowH}%` }}
            aria-hidden
          />
          <i
            className="gms-guide-y"
            style={{ left: `${cur.col * colW}%` }}
            aria-hidden
          />

          <div
            className="gms-snap"
            style={{
              left: `calc(${cur.col * colW}% + ${cur.col > 0 ? 0.5 : 0}cqw)`,
              top: `calc(${cur.row * rowH}% + ${cur.row > 0 ? 0.8 : 0}cqw)`,
              width: `calc(${cur.spanC * colW}% - ${cur.spanC === 1 ? 0.9 : 0.4}cqw)`,
              height: `calc(${cur.spanR * rowH}% - ${cur.spanR === 1 ? 0.8 : 0}cqw)`,
            }}
          >
            <small>SNAPPED · {cur.spanC}×{cur.spanR}</small>
            <b>{lang === "zh" ? "海报模块" : "Module"}</b>
          </div>
        </div>
      </div>

      <div className="gms-row">
        {SLOTS.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={idx === s.id}
            onClick={() => setIdx(s.id)}
          >
            0{s.id + 1} · {s.spanC}×{s.spanR}
          </button>
        ))}
      </div>
    </div>
  );
}
