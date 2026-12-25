"use client";
import { useAfter } from "./wave-input";
import React, { useState } from "react";

export function PolaroidDevelopDemo({
  lang = "zh",
  sceneId = "alpine",
  duration = 620,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dusk = sceneId === "dusk";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const [stage, setStage] = useState<"idle" | "ejected" | "developed">(
    "developed",
  );

  const after = useAfter();
  const exposure = reducedMotion
    ? 0
    : Math.round((1040 * 100) / Math.max(40, speed) / speedScale);
  function shoot() {
    if (stage !== "developed") return;
    setStage("idle");
    after(() => {
      setStage("ejected");
      after(() => setStage("developed"), ms * 0.82);
    }, ms * 0.42);
  }

  return (
    <div
      className="rm-pld"
      data-craft="polaroid-develop"
      data-wave=""
      data-still={reducedMotion}
      style={
        {
          "--pld-ms": ms + "ms",
          "--expose": exposure + "ms",
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-pld{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:3cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-pld{background:#111112;color:#F4F4F5}
        .rm-pld *{box-sizing:border-box}
        .pld-rig{position:relative;width:46cqw;height:52cqw;display:flex;flex-direction:column;align-items:center}
        .pld-slot{width:42cqw;height:4.2cqw;background:#18181B;border-radius:1.4cqw;display:flex;align-items:center;justify-content:space-between;padding:0 2.4cqw;z-index:4;box-shadow:0 .8cqw 1.8cqw rgba(0,0,0,.22)}
        .pld-led{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F;box-shadow:0 0 1cqw rgba(224,49,31,.7)}
        .pld-slot-gap{width:28cqw;height:.7cqw;border-radius:99px;background:#09090B}
        .pld-frame-wrap{position:absolute;top:2.2cqw;width:36cqw;overflow:hidden;padding-bottom:4cqw}
        .pld-card{width:34cqw;margin:0 auto;background:#FFFFFF;padding:2.2cqw 2.2cqw 6.8cqw;border-radius:1.2cqw;box-shadow:var(--lift-shadow);transform:translateY(-86%);transition:transform var(--pld-ms) var(--settle)}
        .pld-card.is-out{transform:translateY(4cqw)}
        .pld-film{position:relative;width:100%;aspect-ratio:1/1;border-radius:.6cqw;overflow:hidden;background:#18181B}
        .pld-art{position:absolute;inset:0;transition:opacity var(--expose) ease,filter var(--expose) ease}
        .pld-art.is-dark{opacity:.12;filter:blur(10px) saturate(.1) contrast(1.4)}
        .pld-art.is-clear{opacity:1;filter:blur(0) saturate(1) contrast(1)}
        .pld-caption{position:absolute;bottom:2cqw;left:2.4cqw;right:2.4cqw;display:flex;justify-content:space-between;font-size:2.57cqw;color:var(--sub);font-weight:500}
        .pld-btn{min-height:8cqw;appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:600;padding:1cqw 2.6cqw;border-radius:2.35cqw;cursor:pointer;display:flex;align-items:center;gap:1.2cqw;transition:transform 150ms var(--spring)}
        [data-theme="dark"] .pld-btn{background:#F4F4F5;color:#18181B}
        .pld-btn:active{transform:scale(.94)}
        .pld-dot{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-pld *{transition:none!important}}
      .pld-card:not(.is-out){transition-duration:calc(var(--pld-ms)*.42)}.pld-art.is-dark{transition-duration:0s}.pld-rig{height:50cqw}.pld-caption{color:#505055}
`}</style>
      <div className="pld-rig">
        <div className="pld-slot">
          <span
            className="pld-led"
            style={{ opacity: stage === "ejected" ? 1 : 0.45 }}
          />
          <span className="pld-slot-gap" />
          <span style={{ width: "1.4cqw" }} />
        </div>
        <div className="pld-frame-wrap">
          <div
            className={`pld-card ${stage === "idle" ? "" : "is-out"}`}
            style={{ position: "relative" }}
          >
            <div className="pld-film">
              <div
                className={`pld-art ${stage === "developed" ? "is-clear" : "is-dark"}`}
              >
                <svg
                  viewBox="0 0 120 120"
                  width="100%"
                  height="100%"
                  aria-hidden
                >
                  <rect
                    width="120"
                    height="120"
                    fill={dusk ? "#27272A" : "#E7ECEF"}
                  />
                  <circle
                    cx="84"
                    cy="34"
                    r="18"
                    fill={dusk ? "#E0311F" : "#E0311F"}
                  />
                  <path
                    d="M0 86 L38 48 L68 78 L88 60 L120 92 L120 120 L0 120 Z"
                    fill={dusk ? "#18181B" : "#27272A"}
                  />
                  <path
                    d="M0 98 L46 70 L82 96 L120 82 L120 120 L0 120 Z"
                    fill={dusk ? "#3F3F46" : "#52525B"}
                  />
                </svg>
              </div>
            </div>
            <div className="pld-caption">
              <span>{dusk ? "BASEL · 19:40" : "ZÜRICH · 09:12"}</span>
              <span>
                {stage === "ejected"
                  ? cn
                    ? "显影中…"
                    : "Developing…"
                  : "№ 242"}
              </span>
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="pld-btn"
        aria-busy={stage !== "developed"}
        onClick={shoot}
      >
        <i className="pld-dot" aria-hidden />
        {cn ? "按下快门出片" : "Eject instant photo"}
      </button>
    </div>
  );
}
