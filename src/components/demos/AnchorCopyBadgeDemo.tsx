"use client";
import React, { useState } from "react";

export function AnchorCopyBadgeDemo({
  lang = "zh",
  sceneId = "light",
  duration = 300,
  rise = 8,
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
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [copied, setCopied] = useState(false);
  const tap = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };
  return (
    <div className="rm-acb" data-dark={dark} style={{ "--acb-ms": `${ms}ms`, "--acb-r": `${rise}px` } as React.CSSProperties}>
      <style>{`
        .rm-acb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-acb[data-dark="true"],[data-theme="dark"] .rm-acb{background:#111112;color:#F4F4F5}
        .rm-acb *{box-sizing:border-box}
        .acb-card{width:62cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.6cqw;padding:4.2cqw 4.6cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;align-items:center;justify-content:space-between;gap:2cqw}
        .rm-acb[data-dark="true"] .acb-card,[data-theme="dark"] .rm-acb .acb-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .acb-card strong{font-size:3.2cqw;font-weight:660;letter-spacing:-.02em}
        .acb-btn{appearance:none;border:0;height:6.8cqw;padding:0 2.4cqw;border-radius:99px;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.2cqw;font-weight:640;cursor:pointer;transition:all var(--acb-ms) cubic-bezier(.22,1,.36,1)}
        .acb-btn[data-c="true"]{background:#E0311F;color:#FFFFFF;transform:translateY(calc(var(--acb-r) * -.25))}
        @media(prefers-reduced-motion:reduce){.rm-acb *{transition:none!important}}
      `}</style>
      <div className="acb-card">
        <strong>{lang === "zh" ? "网格节奏" : "Grid Rhythm"}</strong>
        <button type="button" className="acb-btn" data-c={copied} onClick={tap}>
          {copied ? (lang === "zh" ? "已复制 ✓" : "Copied ✓") : "#"}
        </button>
      </div>
    </div>
  );
}
