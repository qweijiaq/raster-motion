"use client";
import { usePull, useAfter } from "./wave-input";
import React, { useState } from "react";

const MODES = [
  { id: "off", zh: "关灯", en: "Off", cone: "rgba(255,255,255,0)" },
  { id: "warm", zh: "暖光", en: "Warm", cone: "rgba(253,224,71,0.34)" },
  { id: "cool", zh: "日光", en: "Cool", cone: "rgba(159,203,253,0.52)" },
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
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));
  const [idx, setIdx] = useState(1);
  const [yanking, setYanking] = useState(false);
  void sceneId;
  const after = useAfter();
  const cord = usePull(
    (_, dy) => {
      if (dy > 3) yank(true);
    },
    () => yank(false),
  );

  function yank(held: boolean) {
    setYanking(!held && !reducedMotion);
    setIdx((i) => (i + 1) % MODES.length);
    after(() => setYanking(false), 180);
  }

  const m = MODES[idx];

  return (
    <div
      className="rm-dlp"
      data-lit={idx !== 0}
      data-craft="dimmer-lamp-pull"
      data-wave=""
      data-still={reducedMotion}
      style={
        {
          "--dlp-ms": ms + "ms",
          "--dlp-p": pull * 0.28 + "cqw",
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-dlp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#f4f4f5;color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;transition:background-color var(--dlp-ms) ease,color var(--dlp-ms) ease}
        .rm-dlp *{box-sizing:border-box}
        .dlp-cord{width:.45cqw;height:8cqw;background:#71717A}
        .dlp-shade{width:30cqw;height:14cqw;background:#18181B;border-radius:15cqw 15cqw 2cqw 2cqw;box-shadow:0 1.2cqw 2.4cqw rgba(0,0,0,.22);z-index:2;border:1px solid rgba(255,255,255,.12)}
        .dlp-cone{position:absolute;top:22cqw;width:62cqw;height:44cqw;clip-path:polygon(28% 0%,72% 0%,100% 100%,0% 100%);transition:background-color var(--dlp-ms) ease;pointer-events:none}
        .dlp-pull{min-height:8cqw;appearance:none;border:0;background:transparent;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;transform:translateY(var(--distance,0px));transition:transform 220ms cubic-bezier(.34,1.45,.64,1);z-index:3}
        .dlp-chain{width:.35cqw;height:13cqw;background:#A1A1AA}
        .dlp-bead{width:3.4cqw;height:3.4cqw;border-radius:50%;background:#E0311F;box-shadow:0 .4cqw 1cqw rgba(0,0,0,.2)}
        .dlp-lbl{margin-top:auto;margin-bottom:5cqw;font-size:2.76cqw;font-weight:620;opacity:.75}
        @media(prefers-reduced-motion:reduce){.rm-dlp *{transition:none!important}}
      .dlp-cone{mask-image:linear-gradient(black,transparent)}.dlp-pull{min-width:12cqw;cursor:ns-resize}
.rm-dlp[data-lit=false]{background:#252527;color:#f4f4f5}[data-theme=dark] .rm-dlp{background:#111112;color:var(--ink)}[data-theme=dark] .dlp-shade,.rm-dlp[data-lit=false] .dlp-shade{background:#49494e}
`}</style>
      <div className="dlp-cord" />
      <div className="dlp-shade" />
      <div className="dlp-cone" style={{ backgroundColor: m.cone }} />
      <button
        type="button"
        className="dlp-pull"
        {...cord.handlers}
        style={
          {
            "--distance": cord.delta.y
              ? Math.max(0, Math.min(32, cord.delta.y)) + "px"
              : yanking
                ? "var(--dlp-p)"
                : "0px",
            transitionDuration: cord.delta.y ? "0ms" : undefined,
          } as React.CSSProperties
        }
        aria-label={cn ? "拉线开关灯" : "Pull lamp switch"}
      >
        <span className="dlp-chain" />
        <span className="dlp-bead" />
      </button>
      <div className="dlp-lbl">
        {cn ? `拉绳切换 · ${m.zh}` : `Pull cord · ${m.en}`}
      </div>
    </div>
  );
}
