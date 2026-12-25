"use client";
import React, { useState } from "react";

const SEGMENTS = [
  { key: "code", zh: "源码", en: "Code", gb: 18, color: "#18181B" },
  { key: "media", zh: "图像", en: "Media", gb: 46, color: "#E0311F" },
  { key: "cache", zh: "缓存", en: "Cache", gb: 22, color: "#71717A" },
  { key: "free", zh: "可用", en: "Free", gb: 14, color: "#D4D4D8" },
];

export function StorageSplitBarDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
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
  const [pick, setPick] = useState(1);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const cur = SEGMENTS[pick];

  return (
    <div
      className="rm-ssb"
      data-craft="storage-split-bar"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={pick}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-ssb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-ssb,.rm-ssb[data-dark='true']){background:#111113;color:#F4F4F5}
        .ssb-card{width:70cqw;padding:3.6cqw 4cqw;border-radius:2cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;gap:2.4cqw}
        :is([data-theme='dark'] .rm-ssb,.rm-ssb[data-dark='true']) .ssb-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .ssb-head{display:flex;justify-content:space-between;align-items:baseline}
        .ssb-head b{font:700 4.6cqw/1 ui-monospace,monospace;letter-spacing:-.04em}
        .ssb-head small{font:650 1.6cqw ui-monospace,monospace;color:#71717A}
        .ssb-bar{display:flex;height:4.8cqw;border-radius:1.2cqw;overflow:hidden;gap:3px}
        .ssb-seg{appearance:none;border:0;height:100%;cursor:pointer;transition:flex var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}
        .ssb-legend{display:grid;grid-template-columns:repeat(4,1fr);gap:1.4cqw}
        .ssb-item{appearance:none;border:1px solid transparent;border-radius:1cqw;padding:1.2cqw;background:rgba(24,24,27,.035);color:inherit;display:grid;gap:.5cqw;text-align:left;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-ssb,.rm-ssb[data-dark='true']) .ssb-item{background:rgba(255,255,255,.05)}
        .ssb-item[aria-pressed='true']{border-color:#E0311F}
        .ssb-item small{display:flex;align-items:center;gap:.8cqw;font-size:1.5cqw;color:#71717A}
        .ssb-item i{width:1.3cqw;height:1.3cqw;border-radius:50%}
        .ssb-item strong{font:700 1.9cqw ui-monospace,monospace}
      `}</style>

      <div className="ssb-card">
        <div className="ssb-head">
          <b>{cur.gb} GB</b>
          <small>{lang === "zh" ? cur.zh : cur.en} · {cur.gb}% OF 100 GB</small>
        </div>

        <div className="ssb-bar">
          {SEGMENTS.map((s, i) => (
            <button
              key={s.key}
              type="button"
              className="ssb-seg"
              aria-label={s.zh}
              onClick={() => setPick(i)}
              style={{
                flex: i === pick ? s.gb + 12 : s.gb,
                background: s.color,
                opacity: i === pick ? 1 : 0.36,
              }}
            />
          ))}
        </div>

        <div className="ssb-legend">
          {SEGMENTS.map((s, i) => (
            <button key={s.key} type="button" className="ssb-item" aria-pressed={i === pick} onClick={() => setPick(i)}>
              <small><i style={{ background: s.color }} />{lang === "zh" ? s.zh : s.en}</small>
              <strong>{s.gb} GB</strong>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
