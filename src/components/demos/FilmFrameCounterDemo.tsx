"use client";
import React, { useState } from "react";

const MAX_FRAMES = 36;

export function FilmFrameCounterDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 300,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  max?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [frame, setFrame] = useState(12);
  const [cocked, setCocked] = useState(false);
  const [shutterFlash, setShutterFlash] = useState(0);
  const ms = reducedMotion ? 0 : Math.max(110, Math.round(duration / speedScale));

  const prev = frame <= 1 ? MAX_FRAMES : frame - 1;
  const next = frame >= MAX_FRAMES ? 1 : frame + 1;
  const pct = (frame / MAX_FRAMES) * 100;

  function advance() {
    setCocked(true);
    setShutterFlash((k) => k + 1);
    setFrame((f) => (f >= MAX_FRAMES ? 1 : f + 1));
    window.setTimeout(() => setCocked(false), reducedMotion ? 0 : 180);
  }

  function rewind() {
    setFrame(1);
    setShutterFlash((k) => k + 1);
  }

  return (
    <div
      className="rm-ffc"
      data-craft="film-frame-counter"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        @keyframes ffc-roll{from{transform:translateY(42%);opacity:.25}to{transform:translateY(0);opacity:1}}
        @keyframes ffc-flash{0%{opacity:.45}100%{opacity:0}}
        .rm-ffc{container-type:inline-size;position:relative;width:100%;aspect-ratio:4/3;background:radial-gradient(circle at 50% 40%,#232327 0%,#121214 68%,#0b0b0c 100%);color:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;overflow:hidden}
        .ffc-top{position:absolute;top:4.2cqw;left:5cqw;right:5cqw;display:flex;justify-content:space-between;align-items:center;font:600 1.55cqw ui-monospace,monospace;letter-spacing:.08em;color:rgba(244,244,245,.46)}
        .ffc-body{position:relative;width:62cqw;padding:4.2cqw 4.8cqw;border-radius:3cqw;background:linear-gradient(180deg,#26262b 0%,#17171a 100%);box-shadow:0 22px 42px -20px rgba(0,0,0,.85),inset 0 1px 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.08);display:flex;align-items:center;justify-content:space-between;gap:3cqw}
        .ffc-flash{position:absolute;inset:0;border-radius:inherit;background:#fff;pointer-events:none;opacity:0;animation:ffc-flash 260ms ease-out both}
        .ffc-dial-wrap{display:flex;align-items:center;gap:3.2cqw}
        .ffc-win{position:relative;width:21cqw;height:21cqw;border-radius:50%;background:radial-gradient(circle at 50% 30%,#141416,#070708);border:2px solid rgba(255,255,255,.18);box-shadow:inset 0 8px 18px rgba(0,0,0,.85),0 0 0 4px rgba(0,0,0,.35);display:grid;place-items:center;overflow:hidden}
        .ffc-win::before{content:"";position:absolute;inset:0;border-radius:50%;background:linear-gradient(160deg,rgba(255,255,255,.14) 0%,transparent 45%);pointer-events:none}
        .ffc-marker{position:absolute;left:1.6cqw;top:50%;transform:translateY(-50%);width:0;height:0;border-top:1cqw solid transparent;border-bottom:1cqw solid transparent;border-left:1.6cqw solid #E0311F}
        .ffc-drum{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4cqw;animation:ffc-roll var(--ms) cubic-bezier(.22,1,.36,1) both}
        .ffc-drum small{font:600 2.5cqw ui-monospace,monospace;color:rgba(244,244,245,.26)}
        .ffc-drum b{font:700 6.8cqw/1 ui-monospace,monospace;color:#E0311F;letter-spacing:-.03em}
        .ffc-meta{display:grid;gap:1.1cqw}
        .ffc-meta small{font:600 1.4cqw ui-monospace,monospace;letter-spacing:.08em;color:rgba(244,244,245,.45)}
        .ffc-meta strong{font:700 2.4cqw ui-monospace,monospace;color:#F4F4F5}
        .ffc-bar{width:16cqw;height:.9cqw;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}
        .ffc-bar i{display:block;height:100%;background:#E0311F;transition:width var(--ms) cubic-bezier(.22,1,.36,1)}
        .ffc-lever{appearance:none;border:0;width:8.6cqw;height:16cqw;border-radius:99px;background:linear-gradient(180deg,#3f3f46 0%,#1f1f23 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 14px rgba(0,0,0,.55);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:1.4cqw;cursor:pointer;transform-origin:50% 82%;transition:transform var(--ms) cubic-bezier(.34,1.4,.64,1)}
        .ffc-lever i{width:4.4cqw;height:4.4cqw;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff6959,#E0311F 70%,#991b1b);box-shadow:0 3px 8px rgba(0,0,0,.5)}
        .ffc-lever span{margin-top:auto;margin-bottom:1.6cqw;font:650 1.25cqw ui-monospace,monospace;color:rgba(244,244,245,.62)}
        .ffc-lever.is-cock{transform:rotate(24deg)}
        .ffc-acts{display:flex;gap:1.8cqw;align-items:center}
        .ffc-btn{appearance:none;border:0;background:#E0311F;color:#fff;padding:1.15cqw 3.4cqw;border-radius:99px;font-size:2cqw;font-weight:620;cursor:pointer;box-shadow:0 8px 18px -10px rgba(224,49,31,.7);transition:transform 160ms ease,filter 160ms ease}
        .ffc-btn:active{transform:scale(.95)}
        .ffc-ghost{appearance:none;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.04);color:rgba(244,244,245,.82);padding:1.05cqw 2.4cqw;border-radius:99px;font-size:1.85cqw;font-weight:580;cursor:pointer;transition:background 160ms ease}
        .ffc-ghost:hover{background:rgba(255,255,255,.1)}
      `}</style>

      <div className="ffc-top">
        <span>35MM · ISO 400</span>
        <span>{String(frame).padStart(2, "0")} / {MAX_FRAMES}</span>
      </div>

      <div className="ffc-body">
        {shutterFlash > 0 && <div key={shutterFlash} className="ffc-flash" aria-hidden />}
        <div className="ffc-dial-wrap">
          <div className="ffc-win">
            <span className="ffc-marker" aria-hidden />
            <div key={frame} className="ffc-drum">
              <small>{String(prev).padStart(2, "0")}</small>
              <b>{String(frame).padStart(2, "0")}</b>
              <small>{String(next).padStart(2, "0")}</small>
            </div>
          </div>
          <div className="ffc-meta">
            <small>REMAINING</small>
            <strong>{MAX_FRAMES - frame} EXP</strong>
            <div className="ffc-bar" aria-hidden>
              <i style={{ width: `${pct}%` }} />
            </div>
            <small>{frame === MAX_FRAMES ? (lang === "zh" ? "卷尾 · 准备回卷" : "End of roll") : lang === "zh" ? "待过片" : "Ready"}</small>
          </div>
        </div>

        <button
          type="button"
          className={"ffc-lever" + (cocked ? " is-cock" : "")}
          onClick={advance}
          aria-label={lang === "zh" ? "拨动过片杆" : "Advance lever"}
        >
          <i />
          <span>+1</span>
        </button>
      </div>

      <div className="ffc-acts">
        <button type="button" className="ffc-btn" onClick={advance}>
          {lang === "zh" ? "过片 +1" : "Advance +1"}
        </button>
        <button type="button" className="ffc-ghost" onClick={rewind}>
          {lang === "zh" ? "回卷归零" : "Rewind"}
        </button>
      </div>
    </div>
  );
}
