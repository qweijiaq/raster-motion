"use client";
import React, { useState } from "react";

const PRESETS = [
  { zh: "人声", en: "Vocal", v: [76, 52, 84, 38] },
  { zh: "均衡", en: "Flat", v: [50, 50, 50, 50] },
  { zh: "重低", en: "Bass", v: [90, 68, 42, 30] },
];

export function MixerFaderBankDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 420,
  lift = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const [vals, setVals] = useState([76, 52, 84, 38]);
  void lift;

  return (
    <div className="rm-mfb" data-dark={dark ? "true" : undefined} style={{ "--mfb-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-mfb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-mfb[data-dark="true"],[data-theme="dark"] .rm-mfb{background:#111112;color:#F4F4F5}
        .rm-mfb *{box-sizing:border-box}
        .mfb-bank{display:flex;gap:4cqw;padding:3.4cqw 5cqw;background:#FFFFFF;border-radius:2.4cqw;border:1px solid rgba(0,0,0,.07);box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1)}
        .rm-mfb[data-dark="true"] .mfb-bank,[data-theme="dark"] .rm-mfb .mfb-bank{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .mfb-ch{display:flex;flex-direction:column;align-items:center;gap:1.2cqw}
        .mfb-track{position:relative;width:1.4cqw;height:28cqw;background:rgba(128,128,128,.2);border-radius:99px;cursor:pointer}
        .mfb-fill{position:absolute;bottom:0;left:0;right:0;background:#E0311F;border-radius:99px;transition:height var(--mfb-ms) cubic-bezier(.22,1,.36,1)}
        .mfb-cap{position:absolute;left:50%;width:5.4cqw;height:3cqw;margin-left:-2.7cqw;border-radius:.8cqw;background:#18181B;box-shadow:0 .5cqw 1cqw rgba(0,0,0,.22);transform:translateY(50%);transition:bottom var(--mfb-ms) cubic-bezier(.22,1,.36,1)}
        .rm-mfb[data-dark="true"] .mfb-cap,[data-theme="dark"] .rm-mfb .mfb-cap{background:#F4F4F5}
        .mfb-lbl{font-size:1.85cqw;color:#8E8E93;font-weight:640}
        .mfb-row{display:flex;gap:1.4cqw}
        .mfb-btn{appearance:none;border:1px solid rgba(128,128,128,.2);background:#FFFFFF;color:#18181B;font:inherit;font-size:2cqw;font-weight:620;padding:.85cqw 2.2cqw;border-radius:99px;cursor:pointer}
        .rm-mfb[data-dark="true"] .mfb-btn,[data-theme="dark"] .rm-mfb .mfb-btn{background:#27272A;color:#F4F4F5}
        @media(prefers-reduced-motion:reduce){.rm-mfb *{transition:none!important}}
      `}</style>
      <div className="mfb-bank">
        {vals.map((v, i) => (
          <div key={i} className="mfb-ch">
            <div
              className="mfb-track"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const pct = Math.max(8, Math.min(96, Math.round(((r.bottom - e.clientY) / r.height) * 100)));
                setVals((prev) => prev.map((x, idx) => (idx === i ? pct : x)));
              }}
            >
              <div className="mfb-fill" style={{ height: `${v}%` }} />
              <div className="mfb-cap" style={{ bottom: `${v}%` }} />
            </div>
            <span className="mfb-lbl">CH{i + 1}</span>
          </div>
        ))}
      </div>
      <div className="mfb-row">
        {PRESETS.map((p) => (
          <button key={p.en} type="button" className="mfb-btn" onClick={() => setVals(p.v)}>{cn ? p.zh : p.en}</button>
        ))}
      </div>
    </div>
  );
}
