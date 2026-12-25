"use client";
import React, { useState } from "react";

export function OrbitLoaderDemo({
  lang = "zh",
  sceneId = "light",
  duration = 460,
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
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));
  const orbitSec = (1.6 / Math.max(0.4, speed / 100)).toFixed(2);

  const [state, setState] = useState<"idle" | "syncing" | "done">("syncing");

  const nextState = () => {
    setState((s) =>
      s === "idle" ? "syncing" : s === "syncing" ? "done" : "idle",
    );
  };

  return (
    <div
      className="rm-ol"
      data-craft="orbit-loader"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--ol-ms": `${ms}ms`,
          "--ol-sec": `${orbitSec}s`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-ol{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-ol[data-dark="true"],[data-theme="dark"] .rm-ol{background:#111112;color:#F4F4F5}
        .rm-ol *{box-sizing:border-box}
        .ol-stage{position:relative;width:28cqw;height:28cqw;display:grid;place-items:center}
        .ol-ring{position:absolute;inset:0;border-radius:50%;border:1px solid rgba(128,128,128,.22);transition:transform var(--ol-ms) var(--settle),border-color var(--ol-ms) ease}
        .ol-stage[data-state="done"] .ol-ring{border-color:#E0311F;transform:scale(1.06)}
        .ol-spinner{position:absolute;inset:0;animation:ol-spin var(--ol-sec) linear infinite}
        .ol-stage:not([data-state="syncing"]) .ol-spinner{animation-play-state:paused}
        .ol-sat{position:absolute;left:50%;top:0;width:3.6cqw;height:3.6cqw;margin-left:-1.8cqw;margin-top:-1.8cqw;border-radius:50%;background:#E0311F;box-shadow:0 .4cqw 1.2cqw rgba(224,49,31,.4);transition:transform var(--ol-ms) var(--settle),opacity var(--ol-ms) ease}
        .ol-stage[data-state="done"] .ol-sat{opacity:0;transform:scale(.2)}
        @keyframes ol-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        .ol-core{appearance:none;width:16cqw;height:16cqw;border-radius:50%;background:#FFFFFF;color:#18181B;display:grid;place-items:center;cursor:pointer;box-shadow:0 1.8cqw 3.8cqw -1.2cqw rgba(0,0,0,.14);transition:transform var(--ol-ms) var(--settle),background-color var(--ol-ms) ease,color var(--ol-ms) ease}
        .rm-ol[data-dark="true"] .ol-core,[data-theme="dark"] .rm-ol .ol-core{background:#1E1E20;color:#F4F4F5;border-color:rgba(255,255,255,.08)}
        .ol-stage[data-state="done"] .ol-core{background:#E0311F;color:#FFFFFF;border-color:#E0311F}
        .ol-core:active{transform:scale(.92)}
        .ol-tabs{display:flex;gap:.8cqw;background:rgba(128,128,128,.1);padding:.6cqw;border-radius:99px}
        .ol-tabs button{appearance:none;min-height:7.35cqw;border:0;background:transparent;color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease}
        .ol-tabs button[aria-pressed="true"]{background:#FFFFFF;color:#18181B;box-shadow:0 .3cqw .8cqw rgba(0,0,0,.08)}
        .rm-ol[data-dark="true"] .ol-tabs button[aria-pressed="true"],[data-theme="dark"] .rm-ol .ol-tabs button[aria-pressed="true"]{background:#27272A;color:#F4F4F5}
        @media(prefers-reduced-motion:reduce){.rm-ol *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="ol-stage" data-state={state}>
        <div className="ol-ring" />
        <div className="ol-spinner" aria-hidden>
          <span className="ol-sat" />
        </div>
        <button
          type="button"
          className="ol-core"
          aria-label={lang === "zh" ? "切换同步状态" : "Toggle sync state"}
          onClick={nextState}
        >
          {state === "done" ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M4.5 10.5l3.6 3.6 7.4-8.2" />
            </svg>
          ) : (
            <span
              style={{
                width: "2.4cqw",
                height: "2.4cqw",
                borderRadius: "50%",
                background: state === "syncing" ? "#E0311F" : "currentColor",
                opacity: state === "syncing" ? 1 : 0.3,
              }}
            />
          )}
        </button>
      </div>

      <div className="ol-tabs">
        {(
          [
            ["idle", lang === "zh" ? "待机" : "Idle"],
            ["syncing", lang === "zh" ? "同步中" : "Sync"],
            ["done", lang === "zh" ? "完成" : "Done"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={state === id}
            onClick={() => setState(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
