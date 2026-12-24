"use client";
import React, { useState } from "react";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN"];

export function RubberStampInkDemo({
  lang = "zh",
  sceneId = "date",
  duration = 420,
  lift = 14,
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
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const [m, setM] = useState(2);
  const [d, setD] = useState(14);
  const [stamped, setStamped] = useState<string | null>(null);
  const [hit, setHit] = useState(false);

  const label = sceneId === "status" ? `OK · ${MONTHS[m]} ${String(d).padStart(2, "0")}` : `2026 · ${MONTHS[m]} · ${String(d).padStart(2, "0")}`;

  function stamp() {
    setHit(true);
    window.setTimeout(() => {
      setStamped(label);
      setHit(false);
    }, Math.max(80, Math.round(ms * 0.42)));
  }

  return (
    <div className="rm-rsi" style={{ "--rsi-ms": ms + "ms", "--rsi-lift": lift * 0.35 + "cqw" } as React.CSSProperties}>
      <style>{`
        .rm-rsi{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-rsi{background:#111112;color:#F4F4F5}
        .rm-rsi *{box-sizing:border-box}
        .rsi-wheels{display:flex;gap:1.4cqw;background:#FFFFFF;padding:1.6cqw 2cqw;border-radius:1.8cqw;box-shadow:0 1.2cqw 2.4cqw rgba(0,0,0,.08);border:1px solid rgba(0,0,0,.06)}
        [data-theme="dark"] .rsi-wheels{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .rsi-wheel{appearance:none;border:1px solid rgba(128,128,128,.2);background:#FAFAFB;color:#18181B;font:inherit;font-size:2.3cqw;font-weight:700;padding:.9cqw 2cqw;border-radius:1.1cqw;cursor:pointer;min-width:9cqw;transition:transform 140ms cubic-bezier(.34,1.35,.64,1)}
        [data-theme="dark"] .rsi-wheel{background:#27272A;color:#F4F4F5}
        .rsi-wheel:active{transform:translateY(.4cqw) scale(.95)}
        .rsi-paper{position:relative;width:64cqw;height:22cqw;background:#FFFFFF;border-radius:1.8cqw;border:1px solid rgba(0,0,0,.06);box-shadow:0 1.6cqw 3cqw rgba(0,0,0,.09);display:grid;place-items:center;transition:transform var(--rsi-ms) cubic-bezier(.22,1,.36,1)}
        [data-theme="dark"] .rsi-paper{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .rsi-paper.is-hit{transform:translateY(.8cqw) scale(.985)}
        .rsi-mark{border:.38cqw solid #E0311F;color:#E0311F;padding:.9cqw 3.2cqw;border-radius:1cqw;font-size:3.2cqw;font-weight:750;letter-spacing:.08em;transform:rotate(-2deg) scale(1);transition:opacity 180ms ease,transform 320ms cubic-bezier(.34,1.4,.64,1)}
        .rsi-mark.is-empty{border-style:dashed;opacity:.35;color:#8E8E93;border-color:#8E8E93}
        .rsi-btn{appearance:none;border:0;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.1cqw;font-weight:650;padding:1.05cqw 2.8cqw;border-radius:99px;cursor:pointer;transition:transform 140ms cubic-bezier(.34,1.35,.64,1)}
        .rsi-btn:active{transform:translateY(calc(var(--rsi-lift) * .12)) scale(.94)}
        @media(prefers-reduced-motion:reduce){.rm-rsi *{transition:none!important}}
      `}</style>
      <div className="rsi-wheels">
        <button type="button" className="rsi-wheel" onClick={() => setM((v) => (v + 1) % MONTHS.length)}>{MONTHS[m]}</button>
        <button type="button" className="rsi-wheel" onClick={() => setD((v) => (v >= 28 ? 1 : v + 1))}>{String(d).padStart(2, "0")}</button>
        <button type="button" className="rsi-wheel" onClick={() => setStamped(null)}>{cn ? "清空" : "CLR"}</button>
      </div>
      <div className={`rsi-paper ${hit ? "is-hit" : ""}`}>
        <div className={`rsi-mark ${stamped ? "" : "is-empty"}`}>{stamped ?? (cn ? "待盖日期章" : "READY TO STAMP")}</div>
      </div>
      <button type="button" className="rsi-btn" onClick={stamp}>{cn ? "压下日期印章" : "Stamp date"}</button>
    </div>
  );
}
