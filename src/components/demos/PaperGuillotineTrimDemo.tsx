"use client";
import React, { useState } from "react";
export function PaperGuillotineTrimDemo({ lang = "zh", sceneId = "studio", duration = 420, travel = 18, speedScale = 1, reducedMotion = false }: { lang?: "en" | "zh"; sceneId?: string; duration?: number; travel?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(100, Math.round(duration / speedScale));
  const [cut, setCut] = useState(false);
  void sceneId;
  void travel;
  return (
    <div className="rm-pgt" style={{ "--pgt-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-pgt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-pgt{background:#111112;color:#F4F4F5}
        .pgt-bed{position:relative;width:62cqw;height:36cqw;display:flex;align-items:center;justify-content:center}
        .pgt-main{width:42cqw;height:30cqw;background:#fff;border-radius:1.4cqw 0 0 1.4cqw;box-shadow:0 1.6cqw 3cqw rgba(0,0,0,.1);display:grid;place-items:center;font-size:3cqw;font-weight:700;color:#18181B}
        .pgt-scrap{width:14cqw;height:30cqw;background:#E4E4E7;border-radius:0 1.4cqw 1.4cqw 0;border-left:2px dashed #E0311F;transition:transform var(--pgt-ms) cubic-bezier(.32,.72,0,1),opacity var(--pgt-ms) ease}
        .pgt-scrap.is-cut{transform:translate(8cqw,10cqw) rotate(16deg);opacity:.15}
        .pgt-blade{position:absolute;right:11cqw;top:0;bottom:0;width:1.2cqw;background:#18181B;border-radius:99px;transform-origin:50% 0%;transition:transform var(--pgt-ms) cubic-bezier(.34,1.3,.64,1)}
        .pgt-blade.is-cut{transform:rotate(0deg)}
        .pgt-blade:not(.is-cut){transform:rotate(-24deg)}
        .pgt-btn{appearance:none;border:0;background:#E0311F;color:#fff;font:inherit;font-size:2cqw;font-weight:620;padding:.95cqw 2.6cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-pgt *{transition:none!important}}
      `}</style>
      <div className="pgt-bed">
        <div className="pgt-main">{cn ? "A4 成品" : "A4 TRIM"}</div>
        <div className={`pgt-scrap ${cut ? "is-cut" : ""}`} />
        <div className={`pgt-blade ${cut ? "is-cut" : ""}`} />
      </div>
      <button type="button" className="pgt-btn" onClick={() => setCut(c => !c)}>{cut ? (cn ? "抬刀复原出血" : "Restore bleed") : (cn ? "落刀裁切出血" : "Trim bleed")}</button>
    </div>
  );
}