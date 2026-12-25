"use client";
import React, { useState } from "react";

export function ApprovalQueueFlowDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  travel = 24,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const queue =
    lang === "zh"
      ? ["设计稿评审 · #12", "图标包更新 · #13", "动效参数变更 · #14"]
      : ["Design Review · #12", "Icon Update · #13", "Motion Tuning · #14"];
  const [idx, setIdx] = useState(0);
  const [exit, setExit] = useState<number>(0);
  const act = (dir: number) => {
    setExit(dir);
    window.setTimeout(() => {
      setIdx((v) => (v + 1) % queue.length);
      setExit(0);
    }, 220);
  };
  return (
    <div
      className="rm-aqf"
      data-craft="approval-queue-flow"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--aqf-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-aqf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-aqf[data-dark="true"],[data-theme="dark"] .rm-aqf{background:#111112;color:#F4F4F5}
        .rm-aqf *{box-sizing:border-box}
        .aqf-card{width:58cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.14);transition:transform var(--aqf-ms) var(--settle),opacity var(--aqf-ms) ease}
        .rm-aqf[data-dark="true"] .aqf-card,[data-theme="dark"] .rm-aqf .aqf-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .aqf-card strong{display:block;font-size:3.36cqw;font-weight:660}
        .aqf-card span{display:block;margin-top:.8cqw;font-size:2.64cqw;opacity:.5}
        .aqf-btns{display:flex;gap:1.4cqw}
        .aqf-btns button{appearance:none;border:0;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.6cqw;border-radius:99px;cursor:pointer}
        .aqf-no{background:rgba(128,128,128,.12);color:inherit}
        .aqf-ok{background:#18181B;color:#FFFFFF}
        .rm-aqf[data-dark="true"] .aqf-ok,[data-theme="dark"] .rm-aqf .aqf-ok{background:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-aqf *{transition:none!important}}
      `}</style>
      <div
        className="aqf-card"
        style={{
          transform: exit
            ? `translateX(${exit * travel}px) rotate(${exit * 4}deg)`
            : "none",
          opacity: exit ? 0 : 1,
        }}
      >
        <strong>{queue[idx]}</strong>
        <span>
          {lang === "zh"
            ? `待审批 ${idx + 1} / ${queue.length}`
            : `Pending ${idx + 1} / ${queue.length}`}
        </span>
      </div>
      <div className="aqf-btns">
        <button type="button" className="aqf-no" onClick={() => act(-1)}>
          {lang === "zh" ? "驳回" : "Reject"}
        </button>
        <button type="button" className="aqf-ok" onClick={() => act(1)}>
          {lang === "zh" ? "通过" : "Approve"}
        </button>
      </div>
    </div>
  );
}
