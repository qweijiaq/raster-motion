"use client";
import React, { useState } from "react";

export function CheckoutBagSealDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 520,
  overshoot = 22,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  overshoot?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [sealed, setSealed] = useState(false);
  void sceneId;
  void overshoot;

  return (
    <div className="rm-cbs" style={{ "--cbs-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-cbs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-cbs{background:#111112;color:#F4F4F5}
        .rm-cbs *{box-sizing:border-box}
        .cbs-wrap{position:relative;width:36cqw;height:40cqw;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
        .cbs-item{width:14cqw;height:14cqw;border-radius:2cqw;background:#E0311F;margin-bottom:-6cqw;transition:transform var(--cbs-ms) cubic-bezier(.34,1.35,.64,1),opacity 220ms ease}
        .cbs-item.is-in{transform:translateY(12cqw) scale(.5);opacity:0}
        .cbs-bag{position:relative;z-index:2;width:32cqw;height:26cqw;background:#FFFFFF;border-radius:2cqw;border:1px solid rgba(0,0,0,.07);box-shadow:0 2cqw 4cqw rgba(0,0,0,.11);display:grid;place-items:center;transition:transform var(--cbs-ms) cubic-bezier(.34,1.4,.64,1)}
        [data-theme="dark"] .cbs-bag{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .cbs-bag.is-done{transform:translateY(-1.4cqw) scale(1.04)}
        .cbs-seal{width:9cqw;height:9cqw;border-radius:50%;background:#E0311F;color:#FFFFFF;display:grid;place-items:center;font-size:3.6cqw;font-weight:700;opacity:0;transform:scale(.4);transition:opacity 200ms ease,transform var(--cbs-ms) cubic-bezier(.34,1.5,.64,1)}
        .cbs-seal.is-on{opacity:1;transform:scale(1)}
        .cbs-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.1cqw;font-weight:640;padding:1cqw 2.8cqw;border-radius:99px;cursor:pointer}
        [data-theme="dark"] .cbs-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-cbs *{transition:none!important}}
      `}</style>
      <div className="cbs-wrap">
        <div className={`cbs-item ${sealed ? "is-in" : ""}`} />
        <div className={`cbs-bag ${sealed ? "is-done" : ""}`}>
          <div className={`cbs-seal ${sealed ? "is-on" : ""}`}>✓</div>
        </div>
      </div>
      <button type="button" className="cbs-btn" onClick={() => setSealed((s) => !s)}>
        {sealed ? (cn ? "已打包 · 再演一次" : "Packed · Replay") : cn ? "装袋并封口确认" : "Pack & seal order"}
      </button>
    </div>
  );
}
