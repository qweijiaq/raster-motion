"use client";
import React, { useState } from "react";

const RUNS = [
  { key: "index", zh: "索引构建", en: "Index", base: 92, tuned: 57, unit: "ms" },
  { key: "render", zh: "首屏渲染", en: "Render", base: 74, tuned: 42, unit: "ms" },
  { key: "export", zh: "资源导出", en: "Export", base: 86, tuned: 51, unit: "ms" },
] as const;

export function DualRunCompareDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [n, setN] = useState(0);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const cur = RUNS[n];
  const savedPct = Math.round(((cur.base - cur.tuned) / cur.base) * 100);
  const speedup = (cur.base / cur.tuned).toFixed(2);

  return (
    <div
      className="rm-drc"
      data-craft="dual-run-compare"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={n}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-drc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-drc,.rm-drc[data-dark='true']){background:#111113;color:#F4F4F5}
        .drc-card{width:70cqw;padding:3.6cqw 4cqw;border-radius:2cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;gap:2.6cqw}
        :is([data-theme='dark'] .rm-drc,.rm-drc[data-dark='true']) .drc-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .drc-head{display:flex;justify-content:space-between;align-items:baseline}
        .drc-head small{font:650 1.45cqw ui-monospace,monospace;letter-spacing:.08em;color:#71717A}
        .drc-badge{padding:.4cqw 1.4cqw;border-radius:99px;background:rgba(21,128,61,.12);color:#15803D;font:700 1.55cqw ui-monospace,monospace}
        .drc-row{display:grid;gap:1cqw}
        .drc-meta{display:flex;justify-content:space-between;align-items:baseline;font-size:2cqw}
        .drc-meta strong{font-weight:620}
        .drc-meta span{font:700 2.1cqw ui-monospace,monospace}
        .drc-track{height:2.2cqw;border-radius:99px;background:rgba(24,24,27,.07);overflow:hidden}
        :is([data-theme='dark'] .rm-drc,.rm-drc[data-dark='true']) .drc-track{background:rgba(255,255,255,.09)}
        .drc-track i{display:block;height:100%;border-radius:inherit;transform-origin:0 50%;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .drc-track.is-base i{background:#A1A1AA}
        .drc-track.is-tuned i{background:#E0311F}
        .drc-foot{display:flex;justify-content:space-between;align-items:baseline;padding-top:1.2cqw;border-top:1px solid rgba(24,24,27,.08);font-size:1.7cqw;color:#71717A}
        :is([data-theme='dark'] .rm-drc,.rm-drc[data-dark='true']) .drc-foot{border-color:rgba(255,255,255,.09)}
        .drc-foot b{color:inherit;font:700 2cqw ui-monospace,monospace}
        .drc-tabs{position:relative;display:grid;grid-template-columns:repeat(3,1fr);width:50cqw;padding:.55cqw;border-radius:99px;background:rgba(24,24,27,.07);box-shadow:inset 0 0 0 1px rgba(24,24,27,.06)}
        :is([data-theme='dark'] .rm-drc,.rm-drc[data-dark='true']) .drc-tabs{background:rgba(255,255,255,.08)}
        .drc-pill{position:absolute;top:.55cqw;bottom:.55cqw;left:.55cqw;width:calc((100% - 1.1cqw)/3);border-radius:99px;background:#18181B;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-drc,.rm-drc[data-dark='true']) .drc-pill{background:#F4F4F5}
        .drc-tabs button{position:relative;z-index:1;appearance:none;border:0;background:transparent;color:#52525B;padding:.9cqw 0;font-size:1.85cqw;font-weight:620;cursor:pointer;transition:color var(--ms) ease}
        :is([data-theme='dark'] .rm-drc,.rm-drc[data-dark='true']) .drc-tabs button{color:#A1A1AA}
        .drc-tabs button[aria-pressed='true']{color:#fff}
        :is([data-theme='dark'] .rm-drc,.rm-drc[data-dark='true']) .drc-tabs button[aria-pressed='true']{color:#111113}
      `}</style>

      <div className="drc-card">
        <div className="drc-head">
          <small>BENCHMARK · {lang === "zh" ? cur.zh : cur.en}</small>
          <span className="drc-badge">−{savedPct}% · {speedup}×</span>
        </div>

        <div className="drc-row">
          <div className="drc-meta">
            <strong>{lang === "zh" ? "基准版本" : "Baseline"}</strong>
            <span style={{ color: "#71717A" }}>{cur.base} {cur.unit}</span>
          </div>
          <div className="drc-track is-base">
            <i style={{ transform: `scaleX(${cur.base / 100})` }} />
          </div>
        </div>

        <div className="drc-row">
          <div className="drc-meta">
            <strong>{lang === "zh" ? "优化版本" : "Tuned"}</strong>
            <span style={{ color: "#E0311F" }}>{cur.tuned} {cur.unit}</span>
          </div>
          <div className="drc-track is-tuned">
            <i style={{ transform: `scaleX(${cur.tuned / 100})` }} />
          </div>
        </div>

        <div className="drc-foot">
          <span>{lang === "zh" ? "单次节省耗时" : "Saved per run"}</span>
          <b>{cur.base - cur.tuned} {cur.unit}</b>
        </div>
      </div>

      <div className="drc-tabs" role="group" aria-label={lang === "zh" ? "切换基准场景" : "Benchmark"}>
        <i className="drc-pill" style={{ transform: `translateX(${n * 100}%)` }} aria-hidden />
        {RUNS.map((r, i) => (
          <button key={r.key} type="button" aria-pressed={n === i} onClick={() => setN(i)}>
            {lang === "zh" ? r.zh.slice(0, 2) : r.en}
          </button>
        ))}
      </div>
    </div>
  );
}
