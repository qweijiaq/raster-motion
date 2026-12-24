"use client";
import React, { useState } from "react";

const SWATCHES = [
  { hex: "#E0311F", zh: "瑞士红", en: "Swiss Red" },
  { hex: "#18181B", zh: "墨黑", en: "Carbon" },
  { hex: "#2563EB", zh: "群青", en: "Cobalt" },
  { hex: "#16A34A", zh: "松绿", en: "Pine" },
  { hex: "#D97706", zh: "琥珀", en: "Amber" },
];

export function ColorWheelLoupeDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  lift = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const [idx, setIdx] = useState(0);
  const s = SWATCHES[idx];
  void sceneId;
  void lift;

  return (
    <div className="rm-cwl" style={{ "--cwl-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-cwl{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-cwl{background:#111112;color:#F4F4F5}
        .rm-cwl *{box-sizing:border-box}
        .cwl-drop{width:20cqw;height:20cqw;border-radius:50% 50% 50% 8%;transform:rotate(-45deg);box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.18);display:grid;place-items:center;transition:background-color var(--cwl-ms) ease}
        .cwl-drop span{transform:rotate(45deg);color:#FFFFFF;font-size:2.3cqw;font-weight:720;letter-spacing:.04em}
        .cwl-row{display:flex;gap:2.2cqw}
        .cwl-dot{appearance:none;border:0;width:7.2cqw;height:7.2cqw;border-radius:50%;cursor:pointer;transition:transform var(--cwl-ms) cubic-bezier(.34,1.45,.64,1),box-shadow 180ms ease}
        .cwl-dot.is-on{transform:scale(1.24) translateY(-1cqw);box-shadow:0 1.2cqw 2.4cqw rgba(0,0,0,.22),0 0 0 .5cqw #FFFFFF}
        .cwl-lbl{font-size:2.1cqw;color:#8E8E93;font-weight:620}
        @media(prefers-reduced-motion:reduce){.rm-cwl *{transition:none!important}}
      `}</style>
      <div className="cwl-drop" style={{ background: s.hex }}><span>{s.hex}</span></div>
      <div className="cwl-row">
        {SWATCHES.map((sw, i) => (
          <button key={sw.hex} type="button" className={`cwl-dot ${idx === i ? "is-on" : ""}`} style={{ background: sw.hex }} onClick={() => setIdx(i)} aria-label={cn ? sw.zh : sw.en} />
        ))}
      </div>
      <div className="cwl-lbl">{cn ? s.zh : s.en}</div>
    </div>
  );
}
