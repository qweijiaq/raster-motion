"use client";
import React, { useState } from "react";

const MODES = [
  { id: "off", zh: "关灯", en: "Off", cone: "rgba(255,255,255,0)" },
  { id: "warm", zh: "暖光", en: "Warm", cone: "rgba(253,224,71,0.34)" },
  { id: "cool", zh: "日光", en: "Cool", cone: "rgba(219,234,254,0.45)" },
];

export function DimmerLampPullDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 400,
  pull = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  pull?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const [idx, setIdx] = useState(1);
  const [yanking, setYanking] = useState(false);
  void sceneId;

  function yank() {
    setYanking(true);
    setIdx((i) => (i + 1) % MODES.length);
    window.setTimeout(() => setYanking(false), 180);
  }

  const m = MODES[idx];

  return (
    <div className="rm-dlp" style={{ "--dlp-ms": ms + "ms", "--dlp-p": pull * 0.28 + "cqw" } as React.CSSProperties}>
      <style>{`
        .rm-dlp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:${idx === 0 ? "#18181B" : "#F4F4F5"};color:${idx === 0 ? "#F4F4F5" : "#18181B"};display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;transition:background-color var(--dlp-ms) ease,color var(--dlp-ms) ease}
        .rm-dlp *{box-sizing:border-box}
        .dlp-cord{width:.45cqw;height:8cqw;background:#71717A}
        .dlp-shade{width:30cqw;height:14cqw;background:#18181B;border-radius:15cqw 15cqw 2cqw 2cqw;box-shadow:0 1.2cqw 2.4cqw rgba(0,0,0,.22);z-index:2;border:1px solid rgba(255,255,255,.12)}
        .dlp-cone{position:absolute;top:22cqw;width:62cqw;height:44cqw;clip-path:polygon(28% 0%,72% 0%,100% 100%,0% 100%);transition:background-color var(--dlp-ms) ease;pointer-events:none}
        .dlp-pull{appearance:none;border:0;background:transparent;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;transform:translateY(${yanking ? "var(--dlp-p)" : "0"});transition:transform 220ms cubic-bezier(.34,1.45,.64,1);z-index:3}
        .dlp-chain{width:.35cqw;height:13cqw;background:#A1A1AA}
        .dlp-bead{width:3.4cqw;height:3.4cqw;border-radius:50%;background:#E0311F;box-shadow:0 .4cqw 1cqw rgba(0,0,0,.2)}
        .dlp-lbl{margin-top:auto;margin-bottom:5cqw;font-size:2.1cqw;font-weight:620;opacity:.75}
        @media(prefers-reduced-motion:reduce){.rm-dlp *{transition:none!important}}
      `}</style>
      <div className="dlp-cord" />
      <div className="dlp-shade" />
      <div className="dlp-cone" style={{ background: `linear-gradient(180deg, ${m.cone}, transparent)` }} />
      <button type="button" className="dlp-pull" onClick={yank} aria-label={cn ? "拉线开关灯" : "Pull lamp switch"}>
        <span className="dlp-chain" />
        <span className="dlp-bead" />
      </button>
      <div className="dlp-lbl">{cn ? `拉绳切换 · ${m.zh}` : `Pull cord · ${m.en}`}</div>
    </div>
  );
}
