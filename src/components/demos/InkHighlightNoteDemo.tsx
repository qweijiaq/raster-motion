"use client";
import React, { useState } from "react";

export function InkHighlightNoteDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  spread = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  spread?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const [marked, setMarked] = useState(true);

  return (
    <div
      className="rm-ihn"
      data-craft="ink-highlight-note"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--ihn-ms": `${ms}ms`,
          "--ihn-sp": (spread / 100).toFixed(2),
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-ihn{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-ihn[data-dark="true"],[data-theme="dark"] .rm-ihn{background:#111112;color:#F4F4F5}
        .rm-ihn *{box-sizing:border-box}
        .ihn-card{width:64cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.6cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:2.6cqw}
        .rm-ihn[data-dark="true"] .ihn-card,[data-theme="dark"] .rm-ihn .ihn-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .ihn-p{margin:0;font-size:3.17cqw;line-height:1.68;font-weight:500}
        .ihn-mark{appearance:none;min-height:7.35cqw;border:0;padding:0 .5cqw;font:inherit;color:inherit;cursor:pointer;border-radius:.7cqw;background-image:linear-gradient(rgba(224,49,31,var(--ihn-sp)),rgba(224,49,31,var(--ihn-sp)));background-repeat:no-repeat;background-size:0% 100%;transition:background-size var(--ihn-ms) var(--settle),color 200ms ease}
        .ihn-card[data-marked="true"] .ihn-mark{background-size:100% 100%;color:#E0311F}
        .ihn-note{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--ihn-ms) var(--settle),opacity var(--ihn-ms) ease;opacity:0}
        .ihn-card[data-marked="true"] .ihn-note{grid-template-rows:1fr;opacity:1}
        .ihn-inner{overflow:hidden}
        .ihn-chip{margin-top:.8cqw;padding:1.8cqw 2.4cqw;border-radius:2cqw;background:rgba(128,128,128,.08);font-size:2.72cqw;display:flex;align-items:center;gap:1.6cqw}
        .ihn-dot{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F;flex:none}
        @media(prefers-reduced-motion:reduce){.rm-ihn *{transition:none!important}}
      `}</style>

      <div className="ihn-card" data-marked={marked}>
        <p className="ihn-p">
          {lang === "zh" ? (
            <>
              点击这段文字即可体验
              <button
                type="button"
                className="ihn-mark"
                aria-pressed={marked}
                onClick={() => setMarked((v) => !v)}
              >
                划词墨迹高亮
              </button>
              ，批注随后平滑浮现。
            </>
          ) : (
            <>
              Tap the phrase to sweep an{" "}
              <button
                type="button"
                className="ihn-mark"
                aria-pressed={marked}
                onClick={() => setMarked((v) => !v)}
              >
                ink highlight
              </button>{" "}
              and lift its note.
            </>
          )}
        </p>

        <div className="ihn-note">
          <div className="ihn-inner">
            <div className="ihn-chip">
              <i className="ihn-dot" aria-hidden />
              <span>
                {lang === "zh"
                  ? "已添加批注 · 第 04 页"
                  : "Note attached · Page 04"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
