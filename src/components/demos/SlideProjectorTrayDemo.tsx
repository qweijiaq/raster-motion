"use client";
import React, { useState } from "react";

const SLIDES = [
  { no: "01", title: "阿尔卑斯晨雾", place: "ZÜRICH · 06:14", tone: "#334155", accent: "#E0311F" },
  { no: "02", title: "几何立面", place: "BASEL · 11:30", tone: "#27272A", accent: "#F59E0B" },
  { no: "03", title: "湖岸倒影", place: "LUZERN · 17:45", tone: "#1E3A5F", accent: "#38BDF8" },
  { no: "04", title: "夜班站台", place: "BERN · 22:08", tone: "#1F1D24", accent: "#E0311F" },
];

export function SlideProjectorTrayDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 420,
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
  const ms = reducedMotion ? 0 : Math.max(130, Math.round(duration / speedScale));
  const cur = SLIDES[idx];

  return (
    <div
      className="rm-spt"
      data-craft="slide-projector-tray"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        @keyframes spt-beam{0%{opacity:.5;transform:scale(.97)}100%{opacity:1;transform:scale(1)}}
        .rm-spt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#121215;color:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;overflow:hidden}
        .spt-screen{position:relative;width:62cqw;aspect-ratio:16/9;border-radius:1.6cqw;padding:2.4cqw;background:#F4F1EA;box-shadow:0 22px 46px -18px rgba(0,0,0,.85),0 0 60px -20px rgba(255,244,214,.32);display:flex;flex-direction:column;justify-content:space-between;animation:spt-beam var(--ms) cubic-bezier(.22,1,.36,1) both}
        .spt-art{flex:1;border-radius:1cqw;padding:2.4cqw 2.8cqw;display:flex;flex-direction:column;justify-content:space-between;color:#fff;position:relative;overflow:hidden;transition:background var(--ms) ease}
        .spt-geo{position:absolute;right:4cqw;bottom:-3cqw;width:14cqw;height:14cqw;border-radius:50%;opacity:.88;transition:background var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .spt-art small{font:650 1.45cqw ui-monospace,monospace;letter-spacing:.1em;opacity:.75;position:relative;z-index:1}
        .spt-art b{font-size:3.2cqw;letter-spacing:-.025em;position:relative;z-index:1}
        .spt-foot{display:flex;justify-content:space-between;align-items:center;padding-top:1.4cqw;font:650 1.35cqw ui-monospace,monospace;color:#52525B}
        .spt-tray-wrap{width:62cqw;overflow:hidden;padding:1cqw 0}
        .spt-tray{display:grid;grid-template-columns:repeat(4,1fr);gap:1.8cqw}
        .spt-slot{appearance:none;border:1px solid rgba(255,255,255,.14);background:#1D1D22;color:rgba(244,244,245,.66);border-radius:1cqw;padding:1.4cqw 1.2cqw;display:flex;flex-direction:column;align-items:center;gap:.6cqw;cursor:pointer;transition:transform var(--ms) cubic-bezier(.22,1,.36,1),border-color var(--ms) ease,background var(--ms) ease}
        .spt-slot i{width:100%;height:1.2cqw;border-radius:3px}
        .spt-slot span{font:650 1.45cqw ui-monospace,monospace}
        .spt-slot[aria-pressed='true']{background:#2A2A31;border-color:#E0311F;color:#fff;transform:translateY(-1.2cqw);box-shadow:0 10px 18px -10px rgba(224,49,31,.65)}
        .spt-acts{display:flex;gap:1.8cqw;align-items:center}
        .spt-btn{appearance:none;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff;padding:.9cqw 2.4cqw;border-radius:99px;font-size:1.8cqw;font-weight:600;cursor:pointer;transition:background 160ms ease,transform 160ms ease}
        .spt-btn:active{transform:scale(.95)}
        .spt-btn.is-hot{background:#E0311F;border-color:#E0311F}
      `}</style>

      <div key={cur.no} className="spt-screen">
        <div className="spt-art" style={{ background: cur.tone }}>
          <small>{cur.place}</small>
          <b>{cur.title}</b>
          <i className="spt-geo" style={{ background: cur.accent }} aria-hidden />
        </div>
        <div className="spt-foot">
          <span>CAROUSEL · TRAY 01</span>
          <span>SLIDE {cur.no} / 04</span>
        </div>
      </div>

      <div className="spt-tray-wrap">
        <div className="spt-tray">
          {SLIDES.map((s, i) => (
            <button
              key={s.no}
              type="button"
              className="spt-slot"
              aria-pressed={i === idx}
              onClick={() => setIdx(i)}
            >
              <i style={{ background: s.tone, borderLeft: `4px solid ${s.accent}` }} aria-hidden />
              <span>{s.no}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="spt-acts">
        <button
          type="button"
          className="spt-btn"
          onClick={() => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
        >
          ← {lang === "zh" ? "上一张" : "Prev"}
        </button>
        <button
          type="button"
          className="spt-btn is-hot"
          onClick={() => setIdx((i) => (i + 1) % SLIDES.length)}
        >
          {lang === "zh" ? "推进卡槽 →" : "Advance →"}
        </button>
      </div>
    </div>
  );
}
