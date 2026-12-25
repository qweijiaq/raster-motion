"use client";
import React, { useEffect, useState } from "react";

export function AsyncResultSwapDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  travel = 12,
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
    : Math.max(120, Math.round(duration / speedScale));
  const datasets = [
    lang === "zh"
      ? ["网格规范", "字重层级", "留白比例"]
      : ["Grid spec", "Font weight", "Whitespace"],
    lang === "zh"
      ? ["弹性物理", "阻尼回弹", "方向感过渡"]
      : ["Spring physics", "Damped recoil", "Directional slide"],
  ];
  const [setIdx, setSetIdx] = useState(0);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!pending) return;
    const t = window.setTimeout(() => {
      setSetIdx((v) => (v === 0 ? 1 : 0));
      setPending(false);
    }, 460);
    return () => window.clearTimeout(t);
  }, [pending]);

  return (
    <div
      className="rm-ars"
      data-craft="async-result-swap"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--ars-ms": `${ms}ms`,
          "--ars-t": `${travel}px`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-ars{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-ars[data-dark="true"],[data-theme="dark"] .rm-ars{background:#111112;color:#F4F4F5}
        .rm-ars *{box-sizing:border-box}
        .ars-card{width:62cqw;background:#FFFFFF;border-radius:3.6cqw;overflow:hidden;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11)}
        .rm-ars[data-dark="true"] .ars-card,[data-theme="dark"] .rm-ars .ars-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .ars-rail{height:.8cqw;background:transparent;position:relative;overflow:hidden}
        .ars-card[data-wait="true"] .ars-rail::after{content:"";position:absolute;inset:0;width:45%;background:#E0311F;animation:ars-sw 520ms ease-in-out infinite}
        @keyframes ars-sw{from{transform:translateX(-100%)}to{transform:translateX(260%)}}
        .ars-list{padding:2cqw 3.8cqw 3cqw;display:flex;flex-direction:column;transition:opacity var(--ars-ms) ease}
        .ars-card[data-wait="true"] .ars-list{opacity:.45}
        .ars-row{padding:1.9cqw 0;border-bottom:1px solid rgba(128,128,128,.1);font-size:2.96cqw;font-weight:580;animation:ars-in var(--ars-ms) var(--settle)}
        .ars-row:last-child{border-bottom:0}
        @keyframes ars-in{from{opacity:0;transform:translateY(var(--ars-t))}to{opacity:1;transform:none}}
        .ars-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.6cqw;border-radius:99px;cursor:pointer}
        .rm-ars[data-dark="true"] .ars-btn,[data-theme="dark"] .rm-ars .ars-btn{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-ars *{animation:none!important;transition:none!important}}
      `}</style>
      <div className="ars-card" data-wait={pending}>
        <div className="ars-rail" />
        <div className="ars-list" key={setIdx}>
          {datasets[setIdx].map((r) => (
            <div key={r} className="ars-row">
              {r}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="ars-btn"
        onClick={() => setPending(true)}
      >
        {pending
          ? lang === "zh"
            ? "更新中…"
            : "Fetching…"
          : lang === "zh"
            ? "异步切换结果"
            : "Swap Results"}
      </button>
    </div>
  );
}
