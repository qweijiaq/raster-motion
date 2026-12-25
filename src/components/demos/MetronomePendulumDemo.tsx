"use client";
import { dragAxis } from "./wave-input";
import React, { useState } from "react";

export function MetronomePendulumDemo({
  lang = "zh",
  sceneId = "classic",
  duration = 500,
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
  const dark = sceneId === "night";
  const [bpm, setBpm] = useState(108);
  const [playing, setPlaying] = useState(false);
  const swingMs = Math.round(60000 / bpm / speedScale);
  const ratio = bpm - 60;

  return (
    <div
      className="rm-mtp"
      data-craft="metronome-pendulum"
      data-wave=""
      data-still={reducedMotion}
      data-dark={dark ? "true" : undefined}
      style={
        {
          "--mtp-ms": swingMs + "ms",
          "--swing": angle + "deg",
          "--beat": duration / speedScale + "ms",
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-mtp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-mtp[data-dark="true"],[data-theme="dark"] .rm-mtp{background:#111112;color:#F4F4F5}
        .rm-mtp *{box-sizing:border-box}
        .mtp-body{position:relative;width:36cqw;height:40cqw;background:#FFFFFF;clip-path:polygon(24% 0%,76% 0%,100% 100%,0% 100%);border-radius:2cqw;box-shadow:0 2cqw 4cqw rgba(0,0,0,.1);display:flex;align-items:flex-end;justify-content:center;padding-bottom:3cqw}
        .rm-mtp[data-dark="true"] .mtp-body,[data-theme="dark"] .rm-mtp .mtp-body{background:#1E1E20}
        .mtp-arm{position:absolute;bottom:5cqw;left:50%;width:.9cqw;height:33cqw;margin-left:-.45cqw;background:#18181B;border-radius:99px;transform-origin:50% 100%;transition:transform var(--mtp-ms) cubic-bezier(.45,.05,.55,.95)}
        .rm-mtp[data-dark="true"] .mtp-arm,[data-theme="dark"] .rm-mtp .mtp-arm{background:#F4F4F5}
        .mtp-weight{position:absolute;left:50%;width:4.4cqw;height:3cqw;margin-left:-2.2cqw;background:#E0311F;border-radius:.7cqw;box-shadow:0 .4cqw 1cqw rgba(224,49,31,.4);transition:top 180ms ease}
        .mtp-pivot{width:4cqw;height:4cqw;border-radius:50%;background:#E0311F;z-index:3;box-shadow:0 .4cqw 1cqw rgba(0,0,0,.22)}
        .mtp-row{display:flex;align-items:center;gap:2.2cqw}
        .mtp-btn{min-height:8cqw;appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:620;padding:.9cqw 2.4cqw;border-radius:2.35cqw;cursor:pointer}
        .rm-mtp[data-dark="true"] .mtp-btn,[data-theme="dark"] .rm-mtp .mtp-btn{background:#F4F4F5;color:#18181B}
        .mtp-bpm{font-size:3.15cqw;font-weight:630;min-width:14cqw;text-align:center}
        .mtp-range{width:30cqw;accent-color:#E0311F;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-mtp *{transition:none!important}}
      .mtp-body{height:37cqw;overflow:visible;clip-path:none;background:transparent!important}
.mtp-body:before{content:"";position:absolute;inset:0;background:var(--paper);clip-path:polygon(24% 0,76% 0,100% 100%,0 100%)}
.mtp-arm{height:29cqw;animation:mtp-swing var(--mtp-ms) cubic-bezier(.4,0,.6,1) infinite alternate paused;animation-delay:calc(var(--mtp-ms)*-.5)}
.mtp-body[data-running=true] .mtp-arm{animation-play-state:running}
@keyframes mtp-swing{from{transform:rotate(calc(-1 * var(--swing)))}to{transform:rotate(var(--swing))}}
.mtp-pivot{z-index:1}.rm-mtp{gap:2.6cqw}.mtp-weight{transition:top var(--beat) var(--spring)}.mtp-bpm{font-size:4.4cqw}.mtp-btn{min-width:15cqw}
`}</style>
      <div className="mtp-body" data-running={playing && !reducedMotion}>
        <div className="mtp-arm">
          <span
            className="mtp-weight"
            style={{ top: `${Math.round(((bpm - 60) / 100) * 62)}%` }}
          />
        </div>
        <span className="mtp-pivot" />
      </div>
      <div className="mtp-row">
        <button
          type="button"
          disabled={reducedMotion}
          aria-pressed={playing}
          className="mtp-btn"
          onClick={() => setPlaying((p) => !p)}
        >
          {reducedMotion
            ? cn
              ? "静止"
              : "Still"
            : playing
              ? cn
                ? "暂停"
                : "Pause"
              : cn
                ? "摆动"
                : "Start"}
        </button>
        <div className="mtp-bpm">
          {bpm}{" "}
          <span style={{ fontSize: "2.64cqw", color: "#8E8E93" }}>BPM</span>
        </div>
      </div>
      <div
        className="wave-scale mtp-control"
        {...dragAxis("BPM", bpm, 60, 160, setBpm)}
      >
        <i style={{ width: ratio + "%" }} />
        <b style={{ left: ratio + "%" }} />
      </div>
    </div>
  );
}
