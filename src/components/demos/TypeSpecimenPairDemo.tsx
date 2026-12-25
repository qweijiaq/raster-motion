"use client";
import React, { useState } from "react";

const SCALES = [
  { key: "tight", label: "紧凑 1.15×", head: 4.8, body: 2.2, lh: 1.35, track: "-0.04em" },
  { key: "swiss", label: "均衡 1.25×", head: 5.6, body: 2.3, lh: 1.55, track: "-0.03em" },
  { key: "airy", label: "舒展 1.41×", head: 6.4, body: 2.4, lh: 1.72, track: "-0.02em" },
] as const;

export function TypeSpecimenPairDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 340,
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
  const [showGrid, setShowGrid] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const cur = SCALES[idx];

  return (
    <div
      className="rm-tsp"
      data-craft="type-specimen-pair"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-tsp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-tsp,.rm-tsp[data-dark='true']){background:#111113;color:#F4F4F5}
        .tsp-sheet{position:relative;width:70cqw;padding:3.8cqw 4.2cqw;border-radius:1.8cqw;background:#fff;color:#18181B;overflow:hidden;display:grid;gap:1.8cqw;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-tsp,.rm-tsp[data-dark='true']) .tsp-sheet{background:#1A1A1E;color:#F4F4F5;box-shadow:0 18px 36px -20px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.1)}
        .tsp-lines{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(to bottom,rgba(224,49,31,.16) 1px,transparent 1px);background-size:100% 3.2cqw;transition:opacity var(--ms) ease}
        .tsp-meta{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;font:650 1.4cqw ui-monospace,monospace;letter-spacing:.06em;color:#E0311F}
        .tsp-meta span{color:#71717A}
        .tsp-h{position:relative;z-index:1;margin:0;font-weight:750;line-height:1.05;transition:font-size var(--ms) cubic-bezier(.22,1,.36,1),letter-spacing var(--ms) ease}
        .tsp-p{position:relative;z-index:1;margin:0;color:#52525B;transition:font-size var(--ms) cubic-bezier(.22,1,.36,1),line-height var(--ms) ease}
        :is([data-theme='dark'] .rm-tsp,.rm-tsp[data-dark='true']) .tsp-p{color:#D4D4D8}
        .tsp-bar{width:70cqw;display:flex;justify-content:space-between;align-items:center;gap:1.8cqw;flex-wrap:wrap}
        .tsp-tabs{display:flex;gap:1.2cqw}
        .tsp-tabs button,.tsp-grid-btn{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.85cqw 2cqw;border-radius:99px;font-size:1.75cqw;font-weight:600;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-tsp,.rm-tsp[data-dark='true']) .tsp-tabs button,:is([data-theme='dark'] .rm-tsp,.rm-tsp[data-dark='true']) .tsp-grid-btn{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .tsp-tabs button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-tsp,.rm-tsp[data-dark='true']) .tsp-tabs button[aria-pressed='true']{background:#F4F4F5;color:#111113;border-color:#F4F4F5}
        .tsp-grid-btn[aria-pressed='true']{color:#E0311F;border-color:rgba(224,49,31,.45)}
      `}</style>

      <div className="tsp-sheet">
        <div
          className="tsp-lines"
          style={{ opacity: showGrid ? 1 : 0 }}
          aria-hidden
        />
        <div className="tsp-meta">
          <b>{cur.label}</b>
          <span>LH {cur.lh} · {cur.track}</span>
        </div>
        <h3
          className="tsp-h"
          style={{ fontSize: `${cur.head}cqw`, letterSpacing: cur.track }}
        >
          {lang === "zh" ? "秩序与留白" : "Grid & Space"}
        </h3>
        <p
          className="tsp-p"
          style={{ fontSize: `${cur.body}cqw`, lineHeight: cur.lh }}
        >
          {lang === "zh"
            ? "当标题字号与正文行高落在同一组比例阶梯上，眼睛无需费力就能辨别主次。"
            : "Pairing headline scale and body leading on one ratio clarifies hierarchy at a glance."}
        </p>
      </div>

      <div className="tsp-bar">
        <div className="tsp-tabs">
          {SCALES.map((s, i) => (
            <button
              key={s.key}
              type="button"
              aria-pressed={i === idx}
              onClick={() => setIdx(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="tsp-grid-btn"
          aria-pressed={showGrid}
          onClick={() => setShowGrid((v) => !v)}
        >
          {lang === "zh" ? "基线" : "Grid"}
        </button>
      </div>
    </div>
  );
}
