"use client";
import React, { useEffect, useState } from "react";

export function RetryProgressBarDemo({
  lang = "zh",
  sceneId = "light",
  duration = 460,
  threshold = 64,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  threshold?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));

  const [state, setState] = useState<"paused" | "run" | "done">("paused");
  const [pct, setPct] = useState(threshold);

  useEffect(() => {
    if (state !== "run") return;
    let p = threshold;
    const id = window.setInterval(() => {
      p = Math.min(100, p + 4);
      setPct(p);
      if (p >= 100) {
        window.clearInterval(id);
        setState("done");
      }
    }, 55);
    return () => window.clearInterval(id);
  }, [state, threshold]);

  return (
    <div
      className="rm-rpb"
      data-craft="retry-progress-bar"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-rpb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-rpb[data-dark="true"],[data-theme="dark"] .rm-rpb{background:#111112;color:#F4F4F5}
        .rm-rpb *{box-sizing:border-box}
        .rpb-card{width:66cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.4cqw 4.6cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:2.6cqw}
        .rm-rpb[data-dark="true"] .rpb-card,[data-theme="dark"] .rm-rpb .rpb-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .rpb-head{display:flex;justify-content:space-between;align-items:baseline}
        .rpb-head strong{font-size:3.36cqw;font-weight:640}
        .rpb-head span{font-size:2.92cqw;font-weight:660}
        .rpb-track{height:1.8cqw;border-radius:99px;background:rgba(128,128,128,.14);overflow:hidden}
        .rpb-fill{height:100%;border-radius:99px;background:#E0311F;transition:width ${ms}ms var(--settle),background-color 220ms ease}
        .rpb-card[data-state="done"] .rpb-fill{background:#16A34A}
        .rpb-foot{display:flex;justify-content:space-between;align-items:center;font-size:2.64cqw}
        .rpb-foot span{opacity:.52}
        .rpb-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        .rm-rpb[data-dark="true"] .rpb-btn,[data-theme="dark"] .rm-rpb .rpb-btn{background:#F4F4F5;color:#111112}
        @media(prefers-reduced-motion:reduce){.rm-rpb *{transition:none!important}}
      `}</style>

      <div className="rpb-card" data-state={state}>
        <div className="rpb-head">
          <strong>{lang === "zh" ? "断章续传" : "Chapter Retry"}</strong>
          <span aria-live="polite">{pct}%</span>
        </div>

        <div className="rpb-track">
          <div className="rpb-fill" style={{ width: `${pct}%` }} />
        </div>

        <div className="rpb-foot">
          <span>
            {state === "paused"
              ? lang === "zh"
                ? `在 ${threshold}% 中断`
                : `Paused at ${threshold}%`
              : state === "run"
                ? lang === "zh"
                  ? "续传中…"
                  : "Resuming…"
                : lang === "zh"
                  ? "已完成校验"
                  : "Verified"}
          </span>
          <button
            type="button"
            className="rpb-btn"
            onClick={() => {
              if (state === "paused") setState("run");
              else if (state === "done") {
                setPct(threshold);
                setState("paused");
              }
            }}
          >
            {state === "paused"
              ? lang === "zh"
                ? "继续下载"
                : "Resume"
              : state === "run"
                ? lang === "zh"
                  ? "稍候…"
                  : "Wait…"
                : lang === "zh"
                  ? "重置"
                  : "Reset"}
          </button>
        </div>
      </div>
    </div>
  );
}
