"use client";
import React, { useState } from "react";
export function SearchShortcutBarDemo({ lang="zh", duration=340, width=72, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; width?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [open, setOpen] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  return (<div className="rm-ssb" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-ssb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-ssb{background:#111112;color:#F4F4F5}.ssb-bar{appearance:none;border:1px solid rgba(0,0,0,.08);height:11cqw;border-radius:99px;background:#fff;color:#18181B;display:flex;align-items:center;justify-content:space-between;padding:0 3.6cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.1);cursor:pointer;transition:width var(--ms) cubic-bezier(.34,1.35,.64,1);overflow:hidden;white-space:nowrap}.ssb-k{background:#F4F4F5;padding:.6cqw 1.6cqw;border-radius:.9cqw;font-size:2cqw;font-weight:700;color:#52525B}`}</style>
    <button type="button" className="ssb-bar" style={{ width: open ? width+"cqw" : "24cqw" }} onClick={() => setOpen(v=>!v)}><span style={{ fontSize:"2.4cqw", fontWeight:560 }}>{open?(lang==="zh"?"搜索组件、专题或提示词…":"Search library…"):(lang==="zh"?"搜索":"Find")}</span><span className="ssb-k">⌘K</span></button>
    <div style={{ fontSize:"1.95cqw", color:"#8E8E93" }}>{lang==="zh"?"点击展开或收起命令搜索栏":"Click to toggle width"}</div>
  </div>);
}