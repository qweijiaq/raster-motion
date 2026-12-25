"use client";
import React, { useState } from "react";

export function BacklinkPeekCardDemo({
  lang = "zh",
  sceneId = "light",
  duration = 300,
  rise = 10,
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
    : Math.max(120, Math.round(duration / speedScale));
  const [peek, setPeek] = useState(true);
  return (
    <div
      className="rm-bpc"
      data-craft="backlink-peek-card"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--bpc-ms": `${ms}ms`, "--bpc-r": `${rise}px` } as React.CSSProperties
      }
    >
      <style>{`
        .rm-bpc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.2cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-bpc[data-dark="true"],[data-theme="dark"] .rm-bpc{background:#111112;color:#F4F4F5}
        .rm-bpc *{box-sizing:border-box}
        .bpc-pop{width:54cqw;background:#18181B;color:#FFFFFF;border-radius:2.6cqw;padding:2.6cqw 3.2cqw;box-shadow:0 1.8cqw 3.8cqw -1cqw rgba(0,0,0,.3);font-size:2.72cqw;line-height:1.5;transition:transform var(--bpc-ms) var(--settle),opacity var(--bpc-ms) ease}
        .rm-bpc[data-dark="true"] .bpc-pop,[data-theme="dark"] .rm-bpc .bpc-pop{background:#27272A}
        .bpc-pop[data-s="false"]{opacity:0;transform:translateY(var(--bpc-r)) scale(.95);pointer-events:none}
        .bpc-pop strong{display:block;font-size:2.84cqw;color:#E0311F;margin-bottom:.4cqw}
        .bpc-card{width:60cqw;background:#FFFFFF;border-radius:3.2cqw;padding:3.4cqw 4cqw;box-shadow:0 1.8cqw 3.8cqw -1.4cqw rgba(0,0,0,.1);font-size:2.92cqw;line-height:1.55}
        .rm-bpc[data-dark="true"] .bpc-card,[data-theme="dark"] .rm-bpc .bpc-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .bpc-link{appearance:none;border:0;background:rgba(224,49,31,.14);color:#E0311F;font:inherit;font-weight:620;padding:1.48cqw 1.1cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-bpc *{transition:none!important}}
      `}</style>
      <div className="bpc-pop" data-s={peek}>
        <strong>[[{lang === "zh" ? "网格节奏" : "Grid Rhythm"}]]</strong>
        {lang === "zh"
          ? "通过统一基准线保持跨组件秩序。"
          : "Consistent baselines anchor visual calm."}
      </div>
      <div className="bpc-card">
        {lang === "zh" ? (
          <>
            参见{" "}
            <button
              type="button"
              className="bpc-link"
              onClick={() => setPeek((v) => !v)}
            >
              网格节奏
            </button>{" "}
            章节中的定义。
          </>
        ) : (
          <>
            See{" "}
            <button
              type="button"
              className="bpc-link"
              onClick={() => setPeek((v) => !v)}
            >
              Grid Rhythm
            </button>{" "}
            for the full rule.
          </>
        )}
      </div>
    </div>
  );
}
