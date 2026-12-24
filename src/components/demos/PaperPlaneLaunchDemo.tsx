"use client";
import React, { useState } from "react";
export function PaperPlaneLaunchDemo({ lang="zh", duration=520, travel=28, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; travel?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [sent, setSent] = useState(false);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  return (<div className="rm-ppl" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-ppl{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif;overflow:hidden}[data-theme="dark"] .rm-ppl{background:#111112;color:#F4F4F5}.ppl-b{appearance:none;border:0;background:${sent?"#16A34A":"#E0311F"};color:#fff;font:inherit;font-size:2.4cqw;font-weight:660;padding:1.8cqw 4.8cqw;border-radius:99px;cursor:pointer;display:flex;align-items:center;gap:1.8cqw;box-shadow:0 1.6cqw 3.2cqw rgba(0,0,0,.16);transition:background-color 220ms ease}.ppl-ic{display:inline-block;transition:transform var(--ms) cubic-bezier(.32,.72,0,1),opacity var(--ms) ease}`}</style>
    <button type="button" className="ppl-b" onClick={() => setSent(v=>!v)}>
      <span className="ppl-ic" style={{ transform: sent?`translate(${travel}cqw,${-travel*0.55}cqw) rotate(-18deg) scale(.6)`:"none", opacity: sent?0:1 }}>➤</span>
      <span>{sent?(lang==="zh"?"已发送 ✓":"Sent ✓"):(lang==="zh"?"发送消息":"Send message")}</span>
    </button>
    <div style={{ fontSize:"2cqw", color:"#8E8E93" }}>{lang==="zh"?"点击纸飞机沿弧线飞出发送":"Click to launch paper plane"}</div>
  </div>);
}