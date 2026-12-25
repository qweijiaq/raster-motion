"use client";
import React, { useState } from "react";

export function BookmarkFlyInDemo({
  lang = "zh",
  sceneId = "light",
  duration = 400,
  rise = 20,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  rise?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const [saved, setSaved] = useState(false);

  return (
    <div
      className="rm-bfi"
      data-craft="bookmark-fly-in"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--bfi-ms": `${ms}ms`, "--bfi-r": `${rise}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-bfi{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-bfi[data-dark="true"],[data-theme="dark"] .rm-bfi{background:#111112;color:#F4F4F5}
        .rm-bfi *{box-sizing:border-box}
        .bfi-card{position:relative;width:58cqw;height:40cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.6cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
        .rm-bfi[data-dark="true"] .bfi-card,[data-theme="dark"] .rm-bfi .bfi-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .bfi-ribbon{position:absolute;top:0;right:6cqw;width:4.8cqw;height:13cqw;background:#E0311F;clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%);transform:translateY(-102%);transition:transform var(--bfi-ms) cubic-bezier(.34,1.32,.64,1)}
        .bfi-card[data-saved="true"] .bfi-ribbon{transform:translateY(0)}
        .bfi-card strong{font-size:3.8cqw;font-weight:680;letter-spacing:-.02em}
        .bfi-card p{margin:1cqw 0 0;font-size:2.72cqw;opacity:.54}
        .bfi-foot{display:flex;justify-content:space-between;align-items:center}
        .bfi-btn{appearance:none;border:0;padding:1.48cqw 3cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:600;cursor:pointer;transition:background-color 180ms ease,transform 140ms ease}
        .bfi-card[data-saved="true"] .bfi-btn{background:#E0311F}
        .bfi-btn:active{transform:scale(.94)}
        .bfi-count{font-size:2.76cqw;font-weight:620;opacity:.6;transition:transform var(--bfi-ms) cubic-bezier(.34,1.4,.64,1)}
        .bfi-card[data-saved="true"] .bfi-count{transform:translateY(calc(var(--bfi-r) * -.15));color:#E0311F;opacity:1}
        @media(prefers-reduced-motion:reduce){.rm-bfi *{transition:none!important}}
      `}</style>

      <div className="bfi-card" data-saved={saved}>
        <div className="bfi-ribbon" aria-hidden />
        <div>
          <strong>{lang === "zh" ? "丝带入库" : "Saved Ribbon"}</strong>
          <p>
            {lang === "zh"
              ? "收藏时红带从顶边弹性垂落"
              : "Drop a ribbon from the top edge"}
          </p>
        </div>

        <div className="bfi-foot">
          <button
            type="button"
            className="bfi-btn"
            aria-pressed={saved}
            onClick={() => setSaved((v) => !v)}
          >
            {saved
              ? lang === "zh"
                ? "已收藏"
                : "Saved"
              : lang === "zh"
                ? "加入收藏"
                : "Bookmark"}
          </button>
          <span className="bfi-count" aria-live="polite">
            {lang === "zh"
              ? `收藏数 ${saved ? 13 : 12}`
              : `${saved ? 13 : 12} saved`}
          </span>
        </div>
      </div>
    </div>
  );
}
