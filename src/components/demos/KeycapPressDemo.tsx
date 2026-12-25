"use client";
import React, { useState } from "react";

export function KeycapPressDemo({
  lang = "zh",
  sceneId = "ivory",
  duration = 180,
  travel = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "graphite";
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));

  const keys = [
    { k: "⌘", name: "CMD" },
    { k: "K", name: lang === "zh" ? "搜索" : "SEARCH" },
    { k: "↵", name: lang === "zh" ? "执行" : "RUN" },
  ];
  const [down, setDown] = useState<string | null>(null);
  const [last, setLast] = useState("⌘ + K");

  return (
    <div
      className="rm-kp"
      data-craft="keycap-press"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--kp-ms": `${ms}ms`,
          "--kp-t": `${(travel / 10).toFixed(2)}cqw`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-kp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.6cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-kp[data-dark="true"],[data-theme="dark"] .rm-kp{background:#111112;color:#F4F4F5}
        .rm-kp *{box-sizing:border-box}
        .kp-row{display:flex;gap:3cqw;align-items:center}
        .kp-well{padding:1cqw 1cqw 2cqw;border-radius:3.4cqw;background:rgba(0,0,0,.06)}
        .rm-kp[data-dark="true"] .kp-well,[data-theme="dark"] .rm-kp .kp-well{background:rgba(255,255,255,.06)}
        .kp-cap{appearance:none;border:0;width:16cqw;height:16cqw;border-radius:2.8cqw;background:linear-gradient(180deg,#FFFFFF 0%,#F4F4F5 100%);color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.8cqw;cursor:pointer;box-shadow:0 var(--kp-t) 0 #D4D4D8,0 calc(var(--kp-t) + 1.2cqw) 2.4cqw -0.6cqw rgba(0,0,0,.18),inset 0 .2cqw .2cqw #FFFFFF;transition:transform var(--kp-ms) var(--settle),box-shadow var(--kp-ms) var(--settle)}
        .rm-kp[data-dark="true"] .kp-cap,[data-theme="dark"] .rm-kp .kp-cap{background:linear-gradient(180deg,#2F2F33 0%,#222225 100%);color:#F4F4F5;box-shadow:0 var(--kp-t) 0 #141416,0 calc(var(--kp-t) + 1.2cqw) 2.4cqw -0.6cqw rgba(0,0,0,.65),inset 0 .2cqw .2cqw rgba(255,255,255,.12)}
        .kp-cap[data-down="true"],.kp-cap:active{transform:translateY(calc(var(--kp-t) * .88));box-shadow:0 .2cqw 0 #D4D4D8,0 .3cqw .8cqw rgba(0,0,0,.12)}
        .rm-kp[data-dark="true"] .kp-cap[data-down="true"],.rm-kp[data-dark="true"] .kp-cap:active,[data-theme="dark"] .rm-kp .kp-cap:active{box-shadow:0 .2cqw 0 #141416,0 .3cqw .8cqw rgba(0,0,0,.5)}
        .kp-cap strong{font-size:4.8cqw;font-weight:600;line-height:1}
        .kp-cap span{font-size:2.4cqw;opacity:.68;letter-spacing:.1em;font-weight:600}
        .kp-cap[data-accent="true"] strong{color:#E0311F}
        .kp-read{font-size:2.76cqw;opacity:.7;letter-spacing:.08em;font-weight:560}
        @media(prefers-reduced-motion:reduce){.rm-kp *{transition:none!important}}
      `}</style>

      <div className="kp-row">
        {keys.map((item, i) => (
          <div key={item.k} className="kp-well">
            <button
              type="button"
              className="kp-cap"
              data-down={down === item.k}
              data-accent={i === 2}
              onPointerDown={() => {
                setDown(item.k);
                setLast(`${item.k} · ${item.name}`);
              }}
              onPointerUp={() => setDown(null)}
              onPointerLeave={() => setDown(null)}
              onPointerCancel={() => setDown(null)}
              onClick={() => setLast(`${item.k} · ${item.name}`)}
            >
              <strong>{item.k}</strong>
              <span>{item.name}</span>
            </button>
          </div>
        ))}
      </div>

      <span className="kp-read" aria-live="polite">
        {last}
      </span>
    </div>
  );
}
