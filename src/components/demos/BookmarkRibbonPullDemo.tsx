"use client";
import { usePull } from "./wave-input";
import React, { useState } from "react";

export function BookmarkRibbonPullDemo({
  lang = "zh",
  sceneId = "vermilion",
  duration = 440,
  pull = 22,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  pull?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const color = sceneId === "ink" ? "#18181B" : "#E0311F";
  const ms = reducedMotion
    ? 0
    : Math.max(110, Math.round(duration / speedScale));
  const [saved, setSaved] = useState(false);

  const ribbon = usePull(
    (x, y) => {
      if (y > 4) setSaved((v) => !v);
    },
    () => setSaved((v) => !v),
  );

  return (
    <div
      className="rm-brp"
      data-craft="bookmark-ribbon-pull"
      data-wave=""
      data-still={reducedMotion}
      style={
        {
          "--brp-ms": ms + "ms",
          "--brp-c": color,
          "--brp-p": pull * 0.45 + "cqw",
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-brp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-brp{background:#111112;color:#F4F4F5}
        .rm-brp *{box-sizing:border-box}
        .brp-page{position:relative;width:54cqw;height:36cqw;background:#FFFFFF;border-radius:2cqw;border:0;box-shadow:0 1.8cqw 3.4cqw rgba(0,0,0,.1);padding:4.2cqw;display:flex;flex-direction:column;justify-content:space-between;z-index:2}
        [data-theme="dark"] .brp-page{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .brp-title{font-size:3.6cqw;font-weight:680;letter-spacing:-.03em}
        .brp-lines{display:flex;flex-direction:column;gap:1.3cqw}
        .brp-bar{height:.6cqw;border-radius:99px;background:rgba(128,128,128,.18)}
        .brp-ribbon{appearance:none;border:0;padding:0;position:absolute;right:8cqw;bottom:-7cqw;width:6.6cqw;height:19cqw;background:var(--brp-c);clip-path:polygon(0 0,100% 0,100% 100%,50% 80%,0 100%);cursor:pointer;transform-origin:50% 0%;transition:transform var(--brp-ms) cubic-bezier(.34,1.45,.64,1);box-shadow:0 .8cqw 1.8cqw rgba(0,0,0,.18)}
        .brp-ribbon.is-saved{transform:translateY(var(--brp-p)) scaleY(1.12)}
        .brp-ribbon:active{transform:translateY(calc(var(--brp-p) * 1.15))}
        .brp-status{font-size:2.76cqw;color:var(--sub);font-weight:560}
        .brp-status b{color:var(--brp-c)}
        @media(prefers-reduced-motion:reduce){.rm-brp *{transition:none!important}}
      .brp-ribbon{width:8cqw;transition:transform var(--brp-ms) var(--spring),translate var(--brp-ms) var(--spring);cursor:grab}.brp-ribbon:active{cursor:grabbing}.brp-ribbon:focus-visible{filter:brightness(.7)}
`}</style>
      <div className="brp-page">
        <div>
          <div
            style={{
              fontSize: "2.64cqw",
              color: "#8E8E93",
              letterSpacing: ".08em",
            }}
          >
            CHAPTER 04
          </div>
          <div className="brp-title">
            {cn ? "书页的重量" : "Weight of Paper"}
          </div>
        </div>
        <div className="brp-lines">
          <div className="brp-bar" style={{ width: "80%" }} />
          <div className="brp-bar" style={{ width: "68%" }} />
          <div className="brp-bar" style={{ width: "50%" }} />
        </div>
        <button
          type="button"
          className={`brp-ribbon ${saved ? "is-saved" : ""}`}
          {...ribbon.handlers}
          aria-pressed={saved}
          style={
            ribbon.delta.y
              ? {
                  translate:
                    "0 " +
                    Math.min(24, Math.max(0, ribbon.delta.y) * 0.34) +
                    "px",
                  transition: "none",
                }
              : {}
          }
          aria-label={
            saved
              ? cn
                ? "取消书签"
                : "Remove bookmark"
              : cn
                ? "拉下丝带书签"
                : "Pull bookmark ribbon"
          }
        />
      </div>
      <div className="brp-status" style={{ marginTop: "6cqw" }}>
        {saved ? (
          <>
            <b>✓</b> {cn ? "已夹入阅读进度" : "Bookmarked"}
          </>
        ) : cn ? (
          "下拉丝带，记住这一页"
        ) : (
          "Pull ribbon to bookmark"
        )}
      </div>
    </div>
  );
}
