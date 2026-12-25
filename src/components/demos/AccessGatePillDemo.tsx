"use client";
import React, { useState } from "react";

export function AccessGatePillDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const [state, setState] = useState<"locked" | "ask" | "ok">("locked");
  const next = () =>
    setState((s) => (s === "locked" ? "ask" : s === "ask" ? "ok" : "locked"));
  return (
    <div
      className="rm-agp"
      data-craft="access-gate-pill"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--agp-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-agp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-agp[data-dark="true"],[data-theme="dark"] .rm-agp{background:#111112;color:#F4F4F5}
        .rm-agp *{box-sizing:border-box}
        .agp-card{width:58cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4cqw 4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;align-items:center;justify-content:space-between;gap:2cqw}
        .rm-agp[data-dark="true"] .agp-card,[data-theme="dark"] .rm-agp .agp-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .agp-card strong{font-size:3.17cqw;font-weight:640}
        .agp-card span{display:block;font-size:2.6cqw;opacity:.5;margin-top:.4cqw}
        .agp-btn{appearance:none;border:0;padding:1.48cqw 2.6cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.72cqw;font-weight:600;cursor:pointer;transition:background-color var(--agp-ms) ease}
        .agp-btn[data-s="ask"]{background:#F59E0B}
        .agp-btn[data-s="ok"]{background:#16A34A}
        @media(prefers-reduced-motion:reduce){.rm-agp *{transition:none!important}}
      `}</style>
      <div className="agp-card">
        <div>
          <strong>{lang === "zh" ? "私有档案" : "Private Vault"}</strong>
          <span>
            {state === "locked"
              ? lang === "zh"
                ? "需要申请权限"
                : "Restricted"
              : state === "ask"
                ? lang === "zh"
                  ? "等待审批…"
                  : "Pending…"
                : lang === "zh"
                  ? "已获得授权"
                  : "Approved"}
          </span>
        </div>
        <button
          type="button"
          className="agp-btn"
          data-s={state}
          onClick={next}
          style={{ transitionDuration: `${Math.round(ms / (speed / 100))}ms` }}
        >
          {state === "locked"
            ? lang === "zh"
              ? "申请访问"
              : "Request"
            : state === "ask"
              ? lang === "zh"
                ? "通过"
                : "Approve"
              : lang === "zh"
                ? "已授权 ✓"
                : "Granted ✓"}
        </button>
      </div>
    </div>
  );
}
