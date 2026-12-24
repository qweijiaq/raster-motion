"use client";
import React, { useState } from "react";
export function CompassRoseTiltDemo({ lang="zh", duration=260, tilt=18, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; tilt?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [rot, setRot] = useState({ x: 8, y: -8 });
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-crt" style={{ "--ms": ms+"ms" } as React.CSSProperties} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect(); setRot({x:-((e.clientY-r.top)/r.height-.5)*tilt*2, y:((e.clientX-r.left)/r.width-.5)*tilt*2});}} onPointerLeave={()=>setRot({x:0,y:0})}>
    <style>{`.rm-crt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.4cqw;perspective:60cqw;user-select:none;font-family:-apple-system,sans-serif}[data-theme="dark"] .rm-crt{background:#111112;color:#F4F4F5}.crt-disc{width:38cqw;height:38cqw;border-radius:50%;background:#18181B;display:grid;place-items:center;box-shadow:0 2.4cqw 4.4cqw rgba(0,0,0,.24);transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}`}</style>
    <div className="crt-disc" style={{ transform:`rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}><svg viewBox="0 0 100 100" width="76%" height="76%"><polygon points="50,8 60,40 92,50 60,60 50,92 40,60 8,50 40,40" fill="#fff" /><polygon points="50,8 55,45 50,50 45,45" fill="#E0311F" /></svg></div>
    <div style={{ fontSize:"1.95cqw", color:"#8E8E93" }}>{lang==="zh"?"移动指针倾斜 3D 罗盘":"Tilt with pointer"}</div>
  </div>);
}