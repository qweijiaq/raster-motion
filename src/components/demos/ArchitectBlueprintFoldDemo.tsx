"use client";
import React, { useState } from "react";
export function ArchitectBlueprintFoldDemo({ lang = "zh", sceneId = "blue", duration = 520, fold = 72, speedScale = 1, reducedMotion = false }: { lang?: "en" | "zh"; sceneId?: string; duration?: number; fold?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const cn = lang === "zh";
  const bg = sceneId === "mono" ? "#18181B" : "#1D4ED8";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [open, setOpen] = useState(true);
  return (
    <div className="rm-abf" style={{ "--abf-ms": ms + "ms", "--abf-ang": fold + "deg" } as React.CSSProperties}>
      <style>{`
        .rm-abf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-abf{background:#111112;color:#F4F4F5}
        .abf-map{display:flex;width:68cqw;height:38cqw;perspective:90cqw;cursor:pointer;filter:drop-shadow(0 2cqw 3.4cqw rgba(0,0,0,.16))}
        .abf-p{flex:1;background:${bg};border:1px solid rgba(255,255,255,.22);padding:3cqw;color:#fff;display:flex;flex-direction:column;justify-content:space-between;background-image:linear-gradient(rgba(255,255,255,.11) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.11) 1px,transparent 1px);background-size:4cqw 4cqw;transition:transform var(--abf-ms) cubic-bezier(.22,1,.36,1),filter var(--abf-ms) ease}
        .abf-p.l{transform-origin:100% 50%;border-radius:1.4cqw 0 0 1.4cqw}
        .abf-p.r{transform-origin:0% 50%;border-radius:0 1.4cqw 1.4cqw 0}
        .abf-map.is-shut .abf-p.l{transform:rotateY(var(--abf-ang));filter:brightness(.82)}
        .abf-map.is-shut .abf-p.r{transform:rotateY(calc(var(--abf-ang) * -1));filter:brightness(.82)}
        .abf-btn{appearance:none;border:0;background:#18181B;color:#fff;font:inherit;font-size:2.1cqw;font-weight:620;padding:1cqw 2.6cqw;border-radius:99px;cursor:pointer}
        [data-theme="dark"] .abf-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-abf *{transition:none!important}}
      `}</style>
      <div className={`abf-map ${open ? "" : "is-shut"}`} onClick={() => setOpen(o => !o)}>
        <div className="abf-p l"><span style={{ fontSize: "1.8cqw", opacity: .7 }}>PLAN A-01</span><b style={{ fontSize: "3.2cqw" }}>{cn ? "平面轴测" : "Floor"}</b></div>
        <div className="abf-p"><span style={{ fontSize: "1.8cqw", opacity: .7 }}>1 : 50</span><b style={{ fontSize: "3.2cqw" }}>{cn ? "核心区" : "Core"}</b></div>
        <div className="abf-p r"><span style={{ fontSize: "1.8cqw", opacity: .7 }}>ELEV B</span><b style={{ fontSize: "3.2cqw" }}>{cn ? "立面图" : "Elev"}</b></div>
      </div>
      <button type="button" className="abf-btn" onClick={() => setOpen(o => !o)}>{open ? (cn ? "三折收起蓝图" : "Fold blueprint") : (cn ? "展开工程蓝图" : "Unfold blueprint")}</button>
    </div>
  );
}