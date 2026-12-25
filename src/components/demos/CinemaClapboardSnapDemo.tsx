"use client";
import { useAfter } from "./wave-input";
import React, { useState } from "react";

export function CinemaClapboardSnapDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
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
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));
  const [take, setTake] = useState(4);
  const [open, setOpen] = useState(false);
  void sceneId;

  const after = useAfter();
  function clap() {
    if (open) return;
    setOpen(true);
    after(() => {
      setOpen(false);
      after(() => setTake((t) => t + 1), ms * 0.36);
    }, ms * 0.73);
  }

  return (
    <div
      className="rm-ccs"
      data-craft="cinema-clapboard-snap"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--ccs-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-ccs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-ccs{background:#111112;color:#F4F4F5}
        .rm-ccs *{box-sizing:border-box}
        .ccs-board{position:relative;width:58cqw;cursor:pointer;box-shadow:0 2.2cqw 4cqw rgba(0,0,0,.18);border-radius:1.4cqw}
        .ccs-stick{height:6.6cqw;border-radius:1.2cqw 1.2cqw 0 0;background:repeating-linear-gradient(-55deg,#18181B 0 4cqw,#FFFFFF 4cqw 8cqw);transform-origin:0% 100%;transition:transform var(--ccs-ms) cubic-bezier(.34,1.3,.64,1);border:1px solid rgba(0,0,0,.12)}
        .ccs-base{height:30cqw;background:#18181B;color:#FFFFFF;border-radius:0 0 1.6cqw 1.6cqw;padding:3cqw 4cqw;display:flex;flex-direction:column;justify-content:space-between}
        .ccs-top{height:5.4cqw;border-bottom:1px solid rgba(255,255,255,.16);background:repeating-linear-gradient(55deg,#18181B 0 4cqw,#FFFFFF 4cqw 8cqw);margin:-3cqw -4cqw 0;border-radius:0}
        .ccs-grid{display:flex;justify-content:space-between;align-items:flex-end}
        .ccs-num{font-size:6.4cqw;font-weight:660;letter-spacing:-.04em}
        .ccs-lbl{font-size:2.6cqw;color:#A1A1AA;letter-spacing:.1em}
        .ccs-btn{min-height:8cqw;appearance:none;border:0;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:650;padding:1cqw 2.8cqw;border-radius:2.35cqw;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-ccs *{transition:none!important}}
      `}</style>
      <div className="ccs-board" onClick={clap}>
        <div
          className="ccs-stick"
          style={{
            transitionDuration: ms * (open ? 0.68 : 0.36) + "ms",
            transitionTimingFunction: open
              ? "var(--settle)"
              : "cubic-bezier(.55,.04,.95,.62)",
            transform: `rotate(${open ? -angle : 0}deg)`,
          }}
        />
        <div className="ccs-base">
          <div className="ccs-top" />
          <div className="ccs-grid">
            <div>
              <div className="ccs-lbl">SCENE</div>
              <div className="ccs-num">07</div>
            </div>
            <div>
              <div className="ccs-lbl">TAKE</div>
              <div
                aria-live="polite"
                className="ccs-num"
                style={{ color: "#f86149" }}
              >
                {String(take).padStart(2, "0")}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="ccs-lbl">FPS</div>
              <div className="ccs-num">24</div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="ccs-btn" onClick={clap}>
        {cn ? "打板 · Take +1" : "Clap · Take +1"}
      </button>
    </div>
  );
}
