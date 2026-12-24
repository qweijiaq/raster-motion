"use client";
import React, { useState } from "react";

const ACTIONS = [
  { zh: "复制", en: "Copy" },
  { zh: "收藏", en: "Save" },
  { zh: "分享", en: "Share" },
  { zh: "归档", en: "Hide" },
  { zh: "编辑", en: "Edit" },
  { zh: "删除", en: "Del" },
];

export function RadialPieMenuDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 340,
  radius = 22,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  radius?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState(0);
  void sceneId;

  return (
    <div className="rm-rpm" style={{ "--rpm-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-rpm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-rpm{background:#111112;color:#F4F4F5}
        .rm-rpm *{box-sizing:border-box}
        .rpm-stage{position:relative;width:54cqw;height:54cqw;display:grid;place-items:center}
        .rpm-core{appearance:none;border:0;width:12cqw;height:12cqw;border-radius:50%;background:#E0311F;color:#FFFFFF;font:inherit;font-size:4.4cqw;font-weight:700;cursor:pointer;z-index:4;box-shadow:0 1.2cqw 2.6cqw rgba(224,49,31,.35);transition:transform var(--rpm-ms) cubic-bezier(.34,1.4,.64,1)}
        .rpm-item{appearance:none;border:1px solid rgba(0,0,0,.07);background:#FFFFFF;color:#18181B;font:inherit;position:absolute;width:11cqw;height:7.4cqw;border-radius:99px;font-size:2cqw;font-weight:640;cursor:pointer;box-shadow:0 1cqw 2.2cqw rgba(0,0,0,.1);transition:transform var(--rpm-ms) cubic-bezier(.34,1.4,.64,1),opacity var(--rpm-ms) ease,background-color 150ms ease}
        [data-theme="dark"] .rpm-item{background:#1E1E20;color:#F4F4F5;border-color:rgba(255,255,255,.1)}
        .rpm-item.is-on{background:#18181B;color:#FFFFFF}
        [data-theme="dark"] .rpm-item.is-on{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-rpm *{transition:none!important}}
      `}</style>
      <div className="rpm-stage">
        {ACTIONS.map((a, i) => {
          const rad = (i * 60 - 90) * (Math.PI / 180);
          const x = open ? Math.cos(rad) * radius : 0;
          const y = open ? Math.sin(rad) * radius : 0;
          return (
            <button
              key={a.en}
              type="button"
              className={`rpm-item ${picked === i ? "is-on" : ""}`}
              style={{
                opacity: open ? 1 : 0,
                transform: `translate(${x}cqw, ${y}cqw) scale(${open ? 1 : 0.4})`,
                transitionDelay: `${i * 22}ms`,
              }}
              onClick={() => setPicked(i)}
            >
              {cn ? a.zh : a.en}
            </button>
          );
        })}
        <button type="button" className="rpm-core" style={{ transform: `rotate(${open ? 45 : 0}deg)` }} onClick={() => setOpen((o) => !o)} aria-label="Toggle radial menu">+</button>
      </div>
    </div>
  );
}
