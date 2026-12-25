"use client";
import React, { useState } from "react";

const IDEAS = [
  { t: "离线 EPUB 书架", tag: "READ", s: 91 },
  { t: "本地剪贴板去重", tag: "UTIL", s: 78 },
  { t: "通用壁纸合集", tag: "MEDIA", s: 54 },
  { t: "SVG 排版校样台", tag: "TOOL", s: 86 },
];
const CUTS = [50, 75, 88];

export function IdeaRadarFunnelDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 320,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  bar?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [cut, setCut] = useState(75);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const passCount = IDEAS.filter((x) => x.s >= cut).length;

  return (
    <div
      className="rm-irf"
      data-craft="idea-radar-funnel"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-irf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:4.6cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;color:#18181B}
        :is([data-theme='dark'] .rm-irf,.rm-irf[data-dark='true']){background:#111113;color:#F4F4F5}
        .irf-head{width:70cqw;display:flex;justify-content:space-between;align-items:baseline}
        .irf-head small{font:600 1.6cqw ui-monospace,monospace;letter-spacing:.08em;color:#71717A}
        .irf-head strong{font:700 2.2cqw ui-monospace,monospace;color:#E0311F}
        .irf-board{position:relative;width:70cqw;display:grid;gap:1.5cqw}
        .irf-cutline{position:absolute;top:-1cqw;bottom:-1cqw;width:2px;background:#E0311F;z-index:3;pointer-events:none;transition:left var(--ms) cubic-bezier(.22,1,.36,1)}
        .irf-cutline::before{content:attr(data-val);position:absolute;top:-2.8cqw;left:50%;transform:translateX(-50%);font:700 1.4cqw ui-monospace,monospace;color:#fff;background:#E0311F;padding:.25cqw 1cqw;border-radius:99px;white-space:nowrap}
        .irf-item{position:relative;display:grid;gap:1cqw;padding:1.8cqw 2.4cqw;border-radius:1.2cqw;background:#fff;color:#18181B;box-shadow:0 6px 16px -12px rgba(0,0,0,.18),inset 0 0 0 1px rgba(24,24,27,.07);transition:opacity var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-irf,.rm-irf[data-dark='true']) .irf-item{background:#1A1A1E;color:#F4F4F5;box-shadow:0 8px 18px -12px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.1)}
        .irf-meta{display:flex;justify-content:space-between;align-items:center;font-size:2.05cqw;font-weight:600}
        .irf-meta span small{margin-left:1.2cqw;font:600 1.35cqw ui-monospace,monospace;color:#71717A}
        .irf-meta b{font:700 2.1cqw ui-monospace,monospace;transition:color var(--ms) ease}
        .irf-track{height:1cqw;border-radius:99px;background:rgba(24,24,27,.08);overflow:hidden}
        :is([data-theme='dark'] .rm-irf,.rm-irf[data-dark='true']) .irf-track{background:rgba(255,255,255,.1)}
        .irf-track i{display:block;height:100%;border-radius:inherit;transition:background var(--ms) ease,width var(--ms) cubic-bezier(.22,1,.36,1)}
        .irf-slider-wrap{width:70cqw;display:flex;align-items:center;gap:2cqw;margin-top:.4cqw}
        .irf-slider{flex:1;-webkit-appearance:none;appearance:none;height:3px;border-radius:99px;background:rgba(24,24,27,.16);outline:none;cursor:pointer}
        :is([data-theme='dark'] .rm-irf,.rm-irf[data-dark='true']) .irf-slider{background:rgba(255,255,255,.2)}
        .irf-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:2.8cqw;height:2.8cqw;border-radius:50%;background:#E0311F;box-shadow:0 2px 8px rgba(224,49,31,.45);border:2px solid #fff;cursor:pointer}
        .irf-row{display:flex;gap:1.6cqw}
        .irf-row button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.85cqw 2.4cqw;border-radius:99px;font:600 1.75cqw ui-monospace,monospace;cursor:pointer;transition:all var(--ms) ease}
        :is([data-theme='dark'] .rm-irf,.rm-irf[data-dark='true']) .irf-row button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.16)}
        .irf-row button[aria-pressed='true']{background:#E0311F;color:#fff;border-color:#E0311F}
      `}</style>

      <div className="irf-head">
        <small>IDEA RADAR · CUTOFF FUNNEL</small>
        <strong>
          {passCount} / {IDEAS.length} {lang === "zh" ? "通过" : "PASS"}
        </strong>
      </div>

      <div className="irf-board">
        <div
          className="irf-cutline"
          data-val={`≥${cut}`}
          style={{ left: `${cut}%` }}
          aria-hidden
        />
        {IDEAS.map((x) => {
          const pass = x.s >= cut;
          return (
            <div
              key={x.t}
              className="irf-item"
              style={{
                opacity: pass ? 1 : 0.34,
                transform: pass ? "scale(1)" : "scale(.975)",
              }}
            >
              <div className="irf-meta">
                <span>
                  {x.t}
                  <small>{x.tag}</small>
                </span>
                <b style={{ color: pass ? "#E0311F" : "#71717A" }}>{x.s}</b>
              </div>
              <div className="irf-track">
                <i
                  style={{
                    width: `${x.s}%`,
                    background: pass ? "#E0311F" : "#A1A1AA",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="irf-slider-wrap">
        <input
          type="range"
          min={40}
          max={95}
          value={cut}
          onChange={(e) => setCut(Number(e.target.value))}
          aria-label={lang === "zh" ? "通过阈值" : "Cutoff score"}
          className="irf-slider"
        />
        <div className="irf-row">
          {CUTS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cut === c}
              onClick={() => setCut(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
