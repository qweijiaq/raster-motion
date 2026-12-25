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
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const [sealed, setSealed] = useState(false);
  void sceneId;

  return (
    <div
      className="rm-packbag"
      data-craft="checkout-bag-seal"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--packbag-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-packbag{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-packbag{background:#111112;color:#F4F4F5}
        .rm-packbag *{box-sizing:border-box}
        .packbag-wrap{position:relative;width:36cqw;height:40cqw;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
        .packbag-item{width:14cqw;height:14cqw;border-radius:2cqw;background:#E0311F;margin-bottom:-6cqw;transition:transform var(--packbag-ms) var(--spring),opacity 220ms ease}
        .packbag-item.is-in{transform:translateY(12cqw) scale(.5);opacity:0}
        .packbag-bag{position:relative;z-index:2;width:32cqw;height:26cqw;background:#FFFFFF;border-radius:2cqw;border:0;box-shadow:0 2cqw 4cqw rgba(0,0,0,.11);display:grid;place-items:center;transition:transform var(--packbag-ms) cubic-bezier(.34,1.4,.64,1)}
        [data-theme="dark"] .packbag-bag{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .packbag-bag.is-done{transform:translateY(-1.4cqw) scale(1.04)}
        .packbag-seal{width:9cqw;height:9cqw;border-radius:50%;background:#E0311F;color:#FFFFFF;display:grid;place-items:center;font-size:3.6cqw;font-weight:700;opacity:0;transform:scale(.4);transition:opacity 200ms ease,transform var(--packbag-ms) cubic-bezier(.34,1.5,.64,1)}
        .packbag-seal.is-on{opacity:1;transform:scale(1)}
        .packbag-btn{min-height:8cqw;appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:640;padding:1cqw 2.8cqw;border-radius:2.35cqw;cursor:pointer}
        [data-theme="dark"] .packbag-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-packbag *{transition:none!important}}
      .packbag-wrap{height:46cqw}.packbag-item{margin-bottom:3cqw;transition-delay:calc(.28 * var(--packbag-ms));opacity:1}.packbag-item.is-in{transform:translateY(22cqw) scale(.9);opacity:1;transition-delay:0ms}.packbag-bag{transform-origin:50% 100%}.packbag-bag:before{position:absolute;content:"";left:7cqw;right:7cqw;height:6cqw;top:-5.8cqw;border:1.25cqw solid #98989f;border-radius:6cqw 6cqw 0 0;border-bottom:0}.packbag-bag.is-done{animation:packbag-land var(--packbag-ms) var(--settle) .1s both;transform:none}.packbag-bag:after{content:"";position:absolute;top:0;inset-inline:0;height:4cqw;transform-origin:top;transform:rotateX(90deg);background:var(--tone);border-radius:2cqw 2cqw .6cqw .6cqw;transition:transform calc(.5 * var(--packbag-ms)) var(--settle)}.packbag-bag.is-done:after{transform:none;transition-delay:calc(.54 * var(--packbag-ms))}.packbag-seal.is-on{transition-delay:calc(.75 * var(--packbag-ms))}@keyframes packbag-land{0%,42%,100%{transform:none}65%{transform:scaleY(var(--squash)) scaleX(1.025)}}
[data-theme=dark] .rm-packbag .packbag-bag{background:#343439}
`}</style>
      <div
        className="packbag-wrap"
        style={{ "--squash": 1 - overshoot * 0.002 } as React.CSSProperties}
      >
        <div className={`packbag-item ${sealed ? "is-in" : ""}`} />
        <div className={`packbag-bag ${sealed ? "is-done" : ""}`}>
          <div className={`packbag-seal ${sealed ? "is-on" : ""}`}>✓</div>
        </div>
      </div>
      <button
        type="button"
        className="packbag-btn"
        aria-pressed={sealed}
        onClick={() => setSealed((s) => !s)}
      >
        {sealed
          ? cn
            ? "已打包 · 打开"
            : "Packed · Open"
          : cn
            ? "装袋封口"
            : "Pack & seal order"}
      </button>
    </div>
  );
}
