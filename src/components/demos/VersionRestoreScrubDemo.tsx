"use client";
import React, { useState } from "react";

const VERSIONS = [
  { v: "v1.0", time: "2 小时前", words: 420, summary: "初稿建立四栏骨架与标题字阶。" },
  { v: "v1.2", time: "45 分钟前", words: 860, summary: "补充对比图表与关键留白参数。" },
  { v: "v1.4", time: "12 分钟前", words: 1120, summary: "精简导语文案，统一按钮最小宽度。" },
  { v: "HEAD", time: "刚刚", words: 1248, summary: "完成暗黑模式与键盘焦点全量复核。" },
];

export function VersionRestoreScrubDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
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
  const [idx, setIdx] = useState(3);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const cur = VERSIONS[idx];

  return (
    <div
      className="rm-vrs"
      data-craft="version-restore-scrub"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={idx}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        @keyframes vrs-pop{from{opacity:.25;transform:translateY(4px)}to{opacity:1;transform:none}}
        .rm-vrs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-vrs,.rm-vrs[data-dark='true']){background:#111113;color:#F4F4F5}
        .vrs-card{width:70cqw;padding:3.6cqw 4cqw;border-radius:2cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;gap:2.2cqw}
        :is([data-theme='dark'] .rm-vrs,.rm-vrs[data-dark='true']) .vrs-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .vrs-head{display:flex;justify-content:space-between;align-items:baseline}
        .vrs-head b{font:700 3cqw ui-monospace,monospace;color:#E0311F}
        .vrs-head small{font:600 1.6cqw ui-monospace,monospace;color:#71717A}
        .vrs-body{animation:vrs-pop var(--ms) cubic-bezier(.22,1,.36,1) both;display:grid;gap:1cqw}
        .vrs-body p{margin:0;font-size:2.2cqw;line-height:1.55;font-weight:540}
        .vrs-body span{font:600 1.55cqw ui-monospace,monospace;color:#71717A}
        .vrs-rail{display:grid;gap:1.4cqw}
        .vrs-slider{width:100%;-webkit-appearance:none;appearance:none;height:3px;border-radius:99px;background:rgba(24,24,27,.16);outline:none;cursor:pointer}
        :is([data-theme='dark'] .rm-vrs,.rm-vrs[data-dark='true']) .vrs-slider{background:rgba(255,255,255,.2)}
        .vrs-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:2.8cqw;height:2.8cqw;border-radius:50%;background:#E0311F;border:2px solid #fff;box-shadow:0 2px 8px rgba(224,49,31,.45);cursor:pointer}
        .vrs-ticks{display:grid;grid-template-columns:repeat(4,1fr);gap:1cqw}
        .vrs-ticks button{appearance:none;border:0;background:transparent;color:#71717A;font:650 1.5cqw ui-monospace,monospace;cursor:pointer;padding:.4cqw 0;transition:color 160ms ease}
        .vrs-ticks button[aria-pressed='true']{color:#E0311F}
      `}</style>

      <div className="vrs-card">
        <div className="vrs-head">
          <b>{cur.v}</b>
          <small>{cur.time}</small>
        </div>

        <div key={cur.v} className="vrs-body">
          <p>{cur.summary}</p>
          <span>{cur.words} {lang === "zh" ? "字 · 快照已校验" : "words · snapshot ready"}</span>
        </div>

        <div className="vrs-rail">
          <input
            type="range"
            min={0}
            max={VERSIONS.length - 1}
            step={1}
            value={idx}
            onChange={(e) => setIdx(Number(e.target.value))}
            aria-label={lang === "zh" ? "版本时间轴" : "Version timeline"}
            className="vrs-slider"
          />
          <div className="vrs-ticks">
            {VERSIONS.map((v, i) => (
              <button key={v.v} type="button" aria-pressed={i === idx} onClick={() => setIdx(i)}>
                {v.v}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
