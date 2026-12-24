"use client";
import React, { useState } from "react";

export function WaxSealPressDemo({
  lang = "zh",
  sceneId = "crimson",
  duration = 520,
  scale = 112,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  scale?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ink = sceneId === "obsidian" ? "#18181B" : "#C8281D";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [sealed, setSealed] = useState(false);
  const [pressing, setPressing] = useState(false);

  function press() {
    if (sealed) {
      setSealed(false);
      return;
    }
    setPressing(true);
    window.setTimeout(() => {
      setPressing(false);
      setSealed(true);
    }, Math.max(90, Math.round(ms * 0.45)));
  }

  return (
    <div
      className="rm-wsp"
      style={
        {
          "--wsp-ms": ms + "ms",
          "--wsp-ink": ink,
          "--wsp-sc": (scale / 100).toFixed(2),
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-wsp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-wsp{background:#111112;color:#F4F4F5}
        .rm-wsp *{box-sizing:border-box}
        .wsp-card{position:relative;width:68cqw;height:42cqw;background:#FFFFFF;border-radius:2.4cqw;border:1px solid rgba(0,0,0,.06);box-shadow:0 2cqw 4cqw rgba(0,0,0,.09);display:flex;flex-direction:column;justify-content:space-between;padding:4cqw 5cqw;overflow:hidden}
        [data-theme="dark"] .wsp-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .wsp-head{display:flex;justify-content:space-between;font-size:1.95cqw;letter-spacing:.1em;color:#8E8E93;text-transform:uppercase}
        .wsp-lines{display:flex;flex-direction:column;gap:1.5cqw;margin-bottom:1.5cqw}
        .wsp-line{height:.65cqw;border-radius:99px;background:rgba(128,128,128,.16)}
        .wsp-target{position:absolute;right:6cqw;bottom:5.2cqw;width:18cqw;height:18cqw;border-radius:50%;display:grid;place-items:center;cursor:pointer;border:0;background:transparent;padding:0}
        .wsp-ring-guide{position:absolute;inset:0;border-radius:50%;border:.25cqw dashed rgba(128,128,128,.35);transition:opacity 200ms ease}
        .wsp-wax{position:absolute;width:15cqw;height:15cqw;border-radius:46% 54% 51% 49% / 50% 45% 55% 50%;background:radial-gradient(circle at 34% 32%,rgba(255,255,255,.28),transparent 42%),var(--wsp-ink);box-shadow:inset 0 -.6cqw 1.2cqw rgba(0,0,0,.35),0 .8cqw 1.8cqw rgba(0,0,0,.22);transform:scale(.15);opacity:0;transition:transform var(--wsp-ms) cubic-bezier(.34,1.35,.64,1),opacity 180ms ease;display:grid;place-items:center}
        .wsp-wax.is-on{transform:scale(var(--wsp-sc));opacity:1}
        .wsp-wax::before{content:"";position:absolute;inset:2.2cqw;border-radius:50%;border:.35cqw solid rgba(255,255,255,.25)}
        .wsp-wax span{color:rgba(255,255,255,.92);font-size:4.4cqw;font-weight:700;letter-spacing:-.04em}
        .wsp-handle{position:absolute;top:-11cqw;left:50%;width:10cqw;height:16cqw;transform:translate(-50%,0);transition:transform var(--wsp-ms) cubic-bezier(.22,1,.36,1),opacity 220ms ease;pointer-events:none;display:flex;flex-direction:column;align-items:center}
        .wsp-handle.is-down{transform:translate(-50%,13cqw)}
        .wsp-handle.is-away{transform:translate(-50%,-10cqw);opacity:.35}
        .wsp-knob{width:7cqw;height:7cqw;border-radius:50%;background:linear-gradient(145deg,#3F3F46,#09090B);box-shadow:0 .8cqw 1.6cqw rgba(0,0,0,.25)}
        .wsp-stem{width:2.4cqw;height:5cqw;background:linear-gradient(90deg,#D4AF37,#8C6D1F,#E7C86E)}
        .wsp-base{width:11cqw;height:2.4cqw;border-radius:.6cqw;background:linear-gradient(90deg,#B8942A,#F0D57B,#8C6D1F)}
        .wsp-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.1cqw;font-weight:600;padding:1.05cqw 2.8cqw;border-radius:99px;cursor:pointer;transition:transform 150ms cubic-bezier(.34,1.35,.64,1),background-color 180ms ease}
        [data-theme="dark"] .wsp-btn{background:#F4F4F5;color:#18181B}
        .wsp-btn:active{transform:scale(.94)}
        .wsp-btn.is-done{background:var(--wsp-ink);color:#FFFFFF}
        @media(prefers-reduced-motion:reduce){.rm-wsp *{transition:none!important}}
      `}</style>
      <div className="wsp-card">
        <div className="wsp-head">
          <span>{cn ? "契约确认书" : "CERTIFICATE"}</span>
          <span>№ 0241</span>
        </div>
        <div className="wsp-lines" aria-hidden>
          <div className="wsp-line" style={{ width: "62%" }} />
          <div className="wsp-line" style={{ width: "48%" }} />
          <div className="wsp-line" style={{ width: "36%" }} />
        </div>
        <button
          type="button"
          className="wsp-target"
          onClick={press}
          aria-label={sealed ? (cn ? "重盖火漆" : "Reset seal") : cn ? "压下火漆印章" : "Press wax seal"}
        >
          <span className="wsp-ring-guide" style={{ opacity: sealed ? 0 : 1 }} />
          <span className={`wsp-wax ${sealed || pressing ? "is-on" : ""}`}>
            <span>R</span>
          </span>
          <span className={`wsp-handle ${pressing ? "is-down" : sealed ? "is-away" : ""}`} aria-hidden>
            <span className="wsp-knob" />
            <span className="wsp-stem" />
            <span className="wsp-base" />
          </span>
        </button>
      </div>
      <button type="button" className={`wsp-btn ${sealed ? "is-done" : ""}`} onClick={press}>
        {sealed ? (cn ? "已封缄 · 点击复原" : "Sealed · Reset") : cn ? "压下火漆印章" : "Press wax seal"}
      </button>
    </div>
  );
}
