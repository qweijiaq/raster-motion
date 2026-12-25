"use client";
import React, { useState } from "react";

export function TypeInvertHoverDemo({
  lang = "zh",
  sceneId = "light",
  duration = 280,
  travel = 10,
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
  const rows =
    lang === "zh"
      ? ["网格体系", "字重节奏", "弹性物理"]
      : ["Grid System", "Type Rhythm", "Spring Physics"];
  const [act, setAct] = useState(1);
  return (
    <div
      className="rm-tih"
      data-craft="type-invert-hover"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--tih-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-tih{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-tih[data-dark="true"],[data-theme="dark"] .rm-tih{background:#111112;color:#F4F4F5}
        .rm-tih *{box-sizing:border-box}
        .tih-list{width:62cqw;background:#FFFFFF;border-radius:3.2cqw;overflow:hidden;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11)}
        .rm-tih[data-dark="true"] .tih-list,[data-theme="dark"] .rm-tih .tih-list{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .tih-row{appearance:none;border:0;border-bottom:1px solid rgba(128,128,128,.12);background:transparent;color:inherit;font:inherit;width:100%;padding:3.2cqw 4cqw;display:flex;justify-content:space-between;align-items:center;cursor:pointer;position:relative;overflow:hidden;font-size:3.21cqw;font-weight:640}
        .tih-row:last-child{border-bottom:0}
        .tih-bg{position:absolute;inset:0;background:#18181B;transform:translateX(-101%);transition:transform var(--tih-ms) var(--settle)}
        .rm-tih[data-dark="true"] .tih-bg,[data-theme="dark"] .rm-tih .tih-bg{background:#E0311F}
        .tih-row[data-a="true"] .tih-bg{transform:none}
        .tih-lbl{position:relative;z-index:1;transition:transform var(--tih-ms) var(--settle),color var(--tih-ms) ease}
        .tih-row[data-a="true"] .tih-lbl{color:#FFFFFF}
        @media(prefers-reduced-motion:reduce){.rm-tih *{transition:none!important}}
      `}</style>
      <div className="tih-list">
        {rows.map((r, i) => (
          <button
            key={r}
            type="button"
            className="tih-row"
            data-a={act === i}
            onPointerEnter={() => setAct(i)}
            onClick={() => setAct(i)}
          >
            <i className="tih-bg" aria-hidden />
            <span
              className="tih-lbl"
              style={{
                transform: act === i ? `translateX(${travel}px)` : "none",
              }}
            >
              {r}
            </span>
            <span className="tih-lbl">0{i + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
