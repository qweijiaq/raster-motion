"use client";
import React, { useState } from "react";

export function PrintGridSelectDemo({
  lang = "zh",
  sceneId = "light",
  duration = 300,
  scale = 94,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  scale?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const tiles = [
    "#18181B",
    "#E0311F",
    "#3F3F46",
    "#D4D4D8",
    "#52525B",
    "#27272A",
  ];
  const [sel, setSel] = useState<number[]>([1, 3]);

  const toggle = (i: number) =>
    setSel((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
    );

  return (
    <div
      className="rm-pgs"
      data-craft="print-grid-select"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--pgs-ms": `${ms}ms`,
          "--pgs-sc": (scale / 100).toFixed(3),
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-pgs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-pgs[data-dark="true"],[data-theme="dark"] .rm-pgs{background:#111112;color:#F4F4F5}
        .rm-pgs *{box-sizing:border-box}
        .pgs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw;width:54cqw}
        .pgs-tile{appearance:none;border:0;height:14cqw;border-radius:2.2cqw;position:relative;cursor:pointer;transition:transform var(--pgs-ms) var(--settle),box-shadow var(--pgs-ms) ease}
        .pgs-tile[aria-pressed="true"]{transform:scale(var(--pgs-sc));box-shadow:0 0 0 2.5px #E0311F}
        .pgs-badge{position:absolute;right:1.2cqw;top:1.2cqw;width:3.8cqw;height:3.8cqw;border-radius:50%;background:#E0311F;color:#FFFFFF;font-size:2.64cqw;display:grid;place-items:center;transform:scale(0);transition:transform var(--pgs-ms) cubic-bezier(.34,1.4,.64,1)}
        .pgs-tile[aria-pressed="true"] .pgs-badge{transform:scale(1)}
        .pgs-bar{padding:1.1cqw 3.2cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font-size:2.72cqw;font-weight:600;transition:opacity 200ms ease,transform var(--pgs-ms) var(--settle)}
        .rm-pgs[data-dark="true"] .pgs-bar,[data-theme="dark"] .rm-pgs .pgs-bar{background:#F4F4F5;color:#111112}
        .pgs-bar[data-empty="true"]{opacity:.45}
        @media(prefers-reduced-motion:reduce){.rm-pgs *{transition:none!important}}
      `}</style>

      <div className="pgs-grid">
        {tiles.map((c, i) => (
          <button
            key={i}
            type="button"
            className="pgs-tile"
            aria-pressed={sel.includes(i)}
            aria-label={`Print ${i + 1}`}
            style={{ background: c }}
            onClick={() => toggle(i)}
          >
            <span className="pgs-badge" aria-hidden>
              ✓
            </span>
          </button>
        ))}
      </div>

      <div className="pgs-bar" data-empty={sel.length === 0} aria-live="polite">
        {sel.length > 0
          ? lang === "zh"
            ? `已选 ${sel.length} 张 · 导出`
            : `Export ${sel.length} prints`
          : lang === "zh"
            ? "点击选择画片"
            : "Select prints"}
      </div>
    </div>
  );
}
