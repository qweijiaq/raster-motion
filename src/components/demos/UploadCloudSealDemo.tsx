"use client";
import React, { useEffect, useState } from "react";

export function UploadCloudSealDemo({
  lang = "zh",
  sceneId = "light",
  duration = 560,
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
    : Math.max(160, Math.round(duration / speedScale));

  const [state, setState] = useState<"idle" | "up" | "done">("idle");
  const [prog, setProg] = useState(0);

  useEffect(() => {
    if (state !== "up") return;
    let p = 0;
    const step = 4 * (speed / 100);
    const id = window.setInterval(() => {
      p = Math.min(100, p + step);
      setProg(p);
      if (p >= 100) {
        window.clearInterval(id);
        setState("done");
      }
    }, 45);
    return () => window.clearInterval(id);
  }, [state, speed]);

  return (
    <div
      className="rm-ucs"
      data-craft="upload-cloud-seal"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--ucs-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-ucs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-ucs[data-dark="true"],[data-theme="dark"] .rm-ucs{background:#111112;color:#F4F4F5}
        .rm-ucs *{box-sizing:border-box}
        .ucs-btn{appearance:none;border:0;height:14cqw;padding:0 5.6cqw 0 2.6cqw;border-radius:99px;background:#FFFFFF;color:#18181B;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.14);display:flex;align-items:center;gap:3cqw;cursor:pointer;font:inherit;font-size:3.36cqw;font-weight:620;transition:transform var(--ucs-ms) var(--settle),background-color var(--ucs-ms) var(--settle),color var(--ucs-ms) var(--settle),opacity var(--ucs-ms) var(--settle),width var(--ucs-ms) var(--settle),height var(--ucs-ms) var(--settle),gap var(--ucs-ms) var(--settle),padding var(--ucs-ms) var(--settle)}
        .rm-ucs[data-dark="true"] .ucs-btn,[data-theme="dark"] .rm-ucs .ucs-btn{background:#1E1E20;color:#F4F4F5;border-color:rgba(255,255,255,.08)}
        .ucs-btn[data-state="done"]{background:#E0311F;color:#FFFFFF;border-color:#E0311F}
        .ucs-ring-wrap{position:relative;width:8.6cqw;height:8.6cqw;display:grid;place-items:center}
        .ucs-hint{font-size:2.72cqw;opacity:.68;font-weight:560}
        @media(prefers-reduced-motion:reduce){.rm-ucs *{transition:none!important}}
      `}</style>

      <button
        type="button"
        className="ucs-btn"
        data-state={state}
        onClick={() => {
          if (state === "idle") {
            setProg(0);
            setState("up");
          } else if (state === "done") {
            setProg(0);
            setState("idle");
          }
        }}
      >
        <span className="ucs-ring-wrap" aria-hidden>
          <svg
            viewBox="0 0 36 36"
            width="100%"
            height="100%"
            style={{ transform: "rotate(-90deg)" }}
          >
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="3"
            />
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke={state === "done" ? "#FFFFFF" : "#E0311F"}
              strokeWidth="3"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={`${state === "idle" ? 0 : state === "done" ? 100 : prog} 100`}
            />
          </svg>
        </span>
        <span>
          {state === "idle"
            ? lang === "zh"
              ? "同步至云端"
              : "Sync to Cloud"
            : state === "up"
              ? `${Math.round(prog)}%`
              : lang === "zh"
                ? "已同步完成"
                : "Synced"}
        </span>
      </button>

      <span className="ucs-hint">
        {state === "done"
          ? lang === "zh"
            ? "点击重置"
            : "Tap to reset"
          : "\u00A0"}
      </span>
    </div>
  );
}
