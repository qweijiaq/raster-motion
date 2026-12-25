"use client";
import React, { useEffect, useState } from "react";

export function SkeletonToArticleDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
  stagger = 45,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);

  const [ready, setReady] = useState(true);

  useEffect(() => {
    if (ready) return;
    const t = window.setTimeout(() => setReady(true), 880);
    return () => window.clearTimeout(t);
  }, [ready]);

  return (
    <div
      className="rm-sta"
      data-craft="skeleton-to-article"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--sta-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-sta{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-sta[data-dark="true"],[data-theme="dark"] .rm-sta{background:#111112;color:#F4F4F5}
        .rm-sta *{box-sizing:border-box}
        .sta-card{width:64cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.4cqw 4.6cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);display:flex;flex-direction:column;gap:2.2cqw;position:relative}
        .rm-sta[data-dark="true"] .sta-card,[data-theme="dark"] .rm-sta .sta-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .sta-slot{position:relative;display:grid}
        .sta-slot>*{grid-area:1/1;transition:opacity var(--sta-ms) ease,transform var(--sta-ms) var(--settle)}
        .sta-skel{border-radius:99px;background:linear-gradient(90deg,rgba(128,128,128,.12) 25%,rgba(128,128,128,.22) 50%,rgba(128,128,128,.12) 75%);background-size:200% 100%;animation:sta-shim 1.2s ease infinite}
        @keyframes sta-shim{0%{background-position:200% 0}100%{background-position:-200% 0}}
        .sta-card[data-ready="true"] .sta-skel{opacity:0;pointer-events:none}
        .sta-card[data-ready="false"] .sta-real{opacity:0;transform:translateY(.8cqw)}
        .sta-real strong{font-size:3.6cqw;font-weight:680;letter-spacing:-.02em}
        .sta-real p{margin:0;font-size:2.8cqw;line-height:1.55;opacity:.62}
        .sta-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.68cqw;font-weight:580;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-sta *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="sta-card" data-ready={ready}>
        <div className="sta-slot" style={{ minHeight: "4.6cqw" }}>
          <div
            className="sta-skel"
            style={{ width: "62%", height: "3.4cqw" }}
          />
          <div className="sta-real">
            <strong>
              {lang === "zh" ? "正文接替骨架" : "Zero-Shift Load"}
            </strong>
          </div>
        </div>

        <div className="sta-slot" style={{ minHeight: "7.2cqw" }}>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.4cqw" }}
          >
            <div
              className="sta-skel"
              style={{ width: "100%", height: "2cqw" }}
            />
            <div
              className="sta-skel"
              style={{ width: "78%", height: "2cqw" }}
            />
          </div>
          <div
            className="sta-real"
            style={{ transitionDelay: ready ? `${stg}ms` : "0ms" }}
          >
            <p>
              {lang === "zh"
                ? "占位与正文共享同一行高尺寸，载入瞬间丝毫不抖动。"
                : "Skeleton and copy share identical geometry for zero jump."}
            </p>
          </div>
        </div>
      </div>

      <button type="button" className="sta-btn" onClick={() => setReady(false)}>
        {ready
          ? lang === "zh"
            ? "重播载入"
            : "Replay Load"
          : lang === "zh"
            ? "载入中…"
            : "Loading…"}
      </button>
    </div>
  );
}
