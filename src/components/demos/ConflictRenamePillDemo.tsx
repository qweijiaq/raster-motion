"use client";
import React, { useState } from "react";

export function ConflictRenamePillDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  shake = 8,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  shake?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const [state, setState] = useState<"conflict" | "resolved">("conflict");
  const [bump, setBump] = useState(0);
  return (
    <div
      className="rm-crp"
      data-craft="conflict-rename-pill"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--crp-ms": `${ms}ms`,
          "--crp-s": `${shake}px`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-crp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-crp[data-dark="true"],[data-theme="dark"] .rm-crp{background:#111112;color:#F4F4F5}
        .rm-crp *{box-sizing:border-box}
        .crp-card{width:64cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:2.4cqw}
        .rm-crp[data-dark="true"] .crp-card,[data-theme="dark"] .rm-crp .crp-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .crp-name{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:3.21cqw;font-weight:620;padding:1.8cqw 2.4cqw;border-radius:2cqw;background:rgba(128,128,128,.08);display:flex;justify-content:space-between;align-items:center}
        .crp-pill{font-family:-apple-system,BlinkMacSystemFont,sans-serif;font-size:2.48cqw;font-weight:640;padding:.45cqw 1.4cqw;border-radius:99px;background:#E0311F;color:#FFFFFF;animation:crp-sh 360ms cubic-bezier(.36,.07,.19,.97)}
        .crp-pill[data-ok="true"]{background:#16A34A;animation:none}
        @keyframes crp-sh{15%,85%{transform:translateX(calc(var(--crp-s) * -.4))}35%,65%{transform:translateX(var(--crp-s))}}
        .crp-actions{display:flex;gap:1.2cqw}
        .crp-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        .rm-crp[data-dark="true"] .crp-btn,[data-theme="dark"] .rm-crp .crp-btn{background:#F4F4F5;color:#111112}
        .crp-ghost{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.72cqw;font-weight:580;padding:1.48cqw 2.2cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-crp *{animation:none!important}}
      `}</style>
      <div className="crp-card">
        <div className="crp-name">
          <span>
            {state === "resolved" ? "catalogue-v2.pdf" : "catalogue.pdf"}
          </span>
          <span
            key={bump + state}
            className="crp-pill"
            data-ok={state === "resolved"}
          >
            {state === "resolved"
              ? lang === "zh"
                ? "已解决"
                : "OK"
              : lang === "zh"
                ? "同名冲突"
                : "Exists"}
          </span>
        </div>
        <div className="crp-actions">
          {state === "conflict" ? (
            <>
              <button
                type="button"
                className="crp-btn"
                onClick={() => setState("resolved")}
              >
                {lang === "zh" ? "重命名为 -v2" : "Rename -v2"}
              </button>
              <button
                type="button"
                className="crp-ghost"
                onClick={() => setBump((b) => b + 1)}
              >
                {lang === "zh" ? "重试原名" : "Retry"}
              </button>
            </>
          ) : (
            <button
              type="button"
              className="crp-ghost"
              onClick={() => setState("conflict")}
            >
              {lang === "zh" ? "重置演示" : "Reset"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
