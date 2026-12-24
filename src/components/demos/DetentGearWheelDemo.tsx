"use client";
import React, { useState } from "react";
export function DetentGearWheelDemo({ lang="zh", duration=320, angle=45, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; angle?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [step, setStep] = useState(2);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  return (<div className="rm-dgw" style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{`.rm-dgw{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;user-select:none;font-family:-apple-system,sans-serif;font-variant-numeric:tabular-nums}[data-theme="dark"] .rm-dgw{background:#111112;color:#F4F4F5}.dgw-btn{appearance:none;border:0;background:#18181B;color:#fff;font:inherit;font-size:2cqw;font-weight:640;padding:.9cqw 2.4cqw;border-radius:99px;cursor:pointer}[data-theme="dark"] .dgw-btn{background:#F4F4F5;color:#18181B}`}</style>
    <svg viewBox="0 0 120 120" width="38%" style={{ cursor:"pointer" }} onClick={() => setStep(s=>s+1)}>
      <g style={{ transformOrigin:"60px 60px", transform:`rotate(${step * angle}deg)`, transition:"transform var(--ms) cubic-bezier(.34,1.5,.64,1)" }}>
        <circle cx="60" cy="60" r="36" fill="#18181B" />
        {[0,45,90,135,180,225,270,315].map(a => <rect key={a} x="55" y="12" width="10" height="16" rx="3" fill="#18181B" transform={`rotate(${a} 60 60)`} />)}
        <circle cx="60" cy="36" r="5" fill="#E0311F" />
        <circle cx="60" cy="60" r="14" fill="#F4F4F5" />
      </g>
    </svg>
    <button type="button" className="dgw-btn" onClick={() => setStep(s=>s+1)}>{lang==="zh"?`步进 ${step * angle}° →`:`Step ${step * angle}° →`}</button>
  </div>);
}