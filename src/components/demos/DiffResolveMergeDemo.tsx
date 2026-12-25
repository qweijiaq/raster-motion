"use client";
import React, { useState } from "react";

export function DiffResolveMergeDemo({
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
  const [choice, setChoice] = useState<"old" | "new">("new");
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );

  return (
    <div
      className="rm-drm"
      data-craft="diff-resolve-merge"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={choice === "new" ? 1 : 0}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-drm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-drm,.rm-drm[data-dark='true']){background:#111113;color:#F4F4F5}
        .drm-card{width:70cqw;padding:3.4cqw 3.8cqw;border-radius:2cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;gap:1.8cqw}
        :is([data-theme='dark'] .rm-drm,.rm-drm[data-dark='true']) .drm-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .drm-head{display:flex;justify-content:space-between;font:650 1.45cqw ui-monospace,monospace;color:#71717A}
        .drm-head b{color:#15803D}
        .drm-opt{appearance:none;border:1px solid rgba(24,24,27,.12);border-radius:1.3cqw;padding:1.8cqw 2.4cqw;text-align:left;background:rgba(24,24,27,.025);color:inherit;display:grid;gap:.6cqw;cursor:pointer;transition:all var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-drm,.rm-drm[data-dark='true']) .drm-opt{border-color:rgba(255,255,255,.1);background:rgba(255,255,255,.04)}
        .drm-opt small{font:700 1.35cqw ui-monospace,monospace;letter-spacing:.06em;color:#71717A}
        .drm-opt span{font:600 1.95cqw ui-monospace,monospace}
        .drm-opt[aria-pressed='true']{border-color:#15803D;background:rgba(21,128,61,.08);box-shadow:inset 3px 0 0 #15803D}
        .drm-opt[aria-pressed='true'] small{color:#15803D}
        .drm-opt[aria-pressed='false']{opacity:.48}
        .drm-res{padding-top:1.2cqw;border-top:1px solid rgba(24,24,27,.08);display:flex;justify-content:space-between;font:600 1.6cqw ui-monospace,monospace;color:#71717A}
        :is([data-theme='dark'] .rm-drm,.rm-drm[data-dark='true']) .drm-res{border-color:rgba(255,255,255,.09)}
        .drm-res b{color:inherit}
      `}</style>

      <div className="drm-card">
        <div className="drm-head">
          <span>MERGE CONFLICT · spring.ts</span>
          <b>{choice === "new" ? "ACCEPT INCOMING" : "KEEP CURRENT"}</b>
        </div>

        <button type="button" className="drm-opt" aria-pressed={choice === "old"} onClick={() => setChoice("old")}>
          <small>− CURRENT (HEAD)</small>
          <span>duration: 240ms; ease: "linear"</span>
        </button>

        <button type="button" className="drm-opt" aria-pressed={choice === "new"} onClick={() => setChoice("new")}>
          <small>+ INCOMING (POLISH)</small>
          <span>stiffness: 320; damping: 28</span>
        </button>

        <div className="drm-res">
          <span>{lang === "zh" ? "合并结果" : "Resolved"}</span>
          <b>{choice === "new" ? "spring(320, 28)" : "tween(240ms)"}</b>
        </div>
      </div>
    </div>
  );
}
