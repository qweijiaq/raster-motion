"use client";
import React, { useState } from "react";

export function TurntableTonearmDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 560,
  angle = 26,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className="rm-tta"
      data-craft="turntable-tonearm"
      data-wave=""
      data-still={reducedMotion}
      data-dark={dark ? "true" : undefined}
      style={{ "--tta-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        @keyframes ttaSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        .rm-tta{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-tta[data-dark="true"],[data-theme="dark"] .rm-tta{background:#111112;color:#F4F4F5}
        .rm-tta *{box-sizing:border-box}
        .tta-deck{position:relative;width:58cqw;height:40cqw;background:#FFFFFF;border-radius:2.6cqw;border:0;box-shadow:0 2cqw 4cqw rgba(0,0,0,.11);display:flex;align-items:center;padding-left:4.5cqw}
        .rm-tta[data-dark="true"] .tta-deck,[data-theme="dark"] .rm-tta .tta-deck{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .tta-disc{width:32cqw;height:32cqw;border-radius:50%;background:radial-gradient(circle,#E0311F 0 22%,#18181B 23% 100%);display:grid;place-items:center;box-shadow:0 1cqw 2.4cqw rgba(0,0,0,.22)}
        .tta-disc{animation:ttaSpin 3.6s linear infinite paused;position:relative}.tta-disc.is-on{animation-play-state:running}
        .tta-disc::after{content:"";width:2.6cqw;height:2.6cqw;border-radius:50%;background:#FFFFFF}
        .tta-arm-pivot{position:absolute;right:6cqw;top:6cqw;width:6.4cqw;height:6.4cqw;border-radius:50%;background:#D4D4D8;box-shadow:0 .4cqw 1cqw rgba(0,0,0,.18)}
        .tta-arm{position:absolute;right:9cqw;top:9cqw;width:1.1cqw;height:25cqw;background:#52525B;border-radius:99px;transform-origin:50% 0%;transition:transform var(--tta-ms) var(--settle)}
        .tta-arm::after{content:"";position:absolute;bottom:-1cqw;left:-1.1cqw;width:3.3cqw;height:4.2cqw;border-radius:.7cqw;background:#18181B}
        .tta-btn{min-height:8cqw;appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:640;padding:1cqw 2.8cqw;border-radius:2.35cqw;cursor:pointer}
        .rm-tta[data-dark="true"] .tta-btn,[data-theme="dark"] .rm-tta .tta-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.tta-disc{animation:none!important}.rm-tta *{transition:none!important}}
      .tta-disc{background:radial-gradient(circle,#d53b26 0 23%,transparent 23.4%),repeating-radial-gradient(circle,#222225 0 .6cqw,#35353a .62cqw .8cqw)}.tta-disc:before{position:absolute;content:"";width:4cqw;height:.72cqw;border-radius:1cqw;top:11.9cqw;background:#fffc}.tta-arm{background:linear-gradient(90deg,#737379,#ceced4,#5a5a62);box-shadow:.5cqw .6cqw 1cqw #0004}.tta-arm:after{background:#45454c}
[data-theme="dark"] .rm-tta .tta-deck{background:#414146}
`}</style>
      <div className="tta-deck">
        <div className={`tta-disc ${playing ? "is-on" : ""}`} />
        <div className="tta-arm-pivot" />
        <div
          className="tta-arm"
          style={{
            transform: `rotate(${playing ? Math.min(60, Math.max(45, angle + 21)) : 0}deg)`,
          }}
        />
      </div>
      <button
        type="button"
        className="tta-btn"
        aria-pressed={playing}
        onClick={() => setPlaying((p) => !p)}
      >
        {playing
          ? cn
            ? "抬臂暂停"
            : "Lift arm"
          : cn
            ? "落针播放"
            : "Drop needle"}
      </button>
    </div>
  );
}
