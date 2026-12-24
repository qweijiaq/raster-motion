"use client";
import React, { useState } from "react";
export function LetterpressBlockPressDemo({ lang = "zh", sceneId = "paper", duration = 420, lift = 12, speedScale = 1, reducedMotion = false }: { lang?: "en" | "zh"; sceneId?: string; duration?: number; lift?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const [pressed, setPressed] = useState(true);
  void sceneId;
  return (
    <div className="rm-lbp" style={{ "--lbp-ms": ms + "ms", "--lbp-l": lift * 0.1 + "cqw" } as React.CSSProperties}>
      <style>{`
        .rm-lbp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-lbp{background:#111112;color:#F4F4F5}
        .lbp-card{appearance:none;border:0;width:62cqw;height:36cqw;border-radius:2.4cqw;background:#F6F3EC;display:grid;place-items:center;cursor:pointer;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1);transition:transform var(--lbp-ms) cubic-bezier(.34,1.35,.64,1)}
        .lbp-card:active{transform:scale(.97)}
        .lbp-type{font-size:15cqw;font-weight:800;letter-spacing:-.06em;color:#E0311F;transition:all var(--lbp-ms) cubic-bezier(.22,1,.36,1)}
        .lbp-type.is-in{color:#E8E3D9;text-shadow:0 2px 1px rgba(255,255,255,.9),0 -2px 2px rgba(0,0,0,.22)}
        .lbp-btn{appearance:none;border:0;background:#18181B;color:#fff;font:inherit;font-size:2.1cqw;font-weight:620;padding:1cqw 2.6cqw;border-radius:99px;cursor:pointer}
        [data-theme="dark"] .lbp-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-lbp *{transition:none!important}}
      `}</style>
      <button type="button" className="lbp-card" onClick={() => setPressed(v => !v)}>
        <span className={`lbp-type ${pressed ? "is-in" : ""}`}>Aa</span>
      </button>
      <button type="button" className="lbp-btn" onClick={() => setPressed(v => !v)}>{pressed ? (cn ? "抬起凸版印模" : "Raise ink") : (cn ? "压入纸面凹印" : "Deboss type")}</button>
    </div>
  );
}