"use client";
import React, { useState } from "react";

export function MagneticButtonDemo({
  lang = "zh",
  sceneId = "ink",
  duration = 360,
  pull = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  pull?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const light = sceneId === "porcelain";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <div
      className="rm-mb"
      data-craft="magnetic-button"
      data-still={reducedMotion}
      data-light={light}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx =
          (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const ny =
          (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        setOffset({ x: nx * pull, y: ny * pull * 0.72 });
      }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        setOffset({ x: 0, y: 0 });
      }}
    >
      <style>{`
        .rm-mb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-mb{background:#111112;color:#F4F4F5}
        .rm-mb *{box-sizing:border-box}
        .mb-ring{position:absolute;width:44cqw;height:44cqw;border-radius:50%;border:1px dashed rgba(128,128,128,.22);pointer-events:none;transition:transform 320ms var(--settle),opacity 260ms ease}
        .mb-btn{appearance:none;border:0;padding:3.8cqw 7.6cqw;border-radius:99px;background:#18181B;color:#FFFFFF;font:inherit;font-size:3.36cqw;font-weight:620;letter-spacing:.02em;cursor:pointer;position:relative;box-shadow:0 2.2cqw 4.4cqw -1.2cqw rgba(0,0,0,.32),0 .4cqw 1cqw rgba(0,0,0,.1);display:flex;align-items:center;gap:1.8cqw}
        .rm-mb[data-light="true"] .mb-btn{background:#FFFFFF;color:#18181B;border:1px solid rgba(0,0,0,.065);box-shadow:0 2.2cqw 4.4cqw -1.4cqw rgba(0,0,0,.16),0 .4cqw 1cqw rgba(0,0,0,.05)}
        .mb-btn[data-sent="true"]{background:#E0311F;color:#FFFFFF}
        .mb-dot{width:1.6cqw;height:1.6cqw;border-radius:50%;background:#E0311F;transition:background-color 200ms ease}
        .mb-btn[data-sent="true"] .mb-dot{background:#FFFFFF}
        .mb-label{display:inline-block}
        @media(prefers-reduced-motion:reduce){.rm-mb *{transition:none!important}}
      `}</style>

      <div
        className="mb-ring"
        style={{
          opacity: hover ? 0.9 : 0.45,
          transform: `scale(${hover ? 1.06 : 0.96})`,
        }}
        aria-hidden
      />

      <button
        type="button"
        className="mb-btn"
        data-sent={sent}
        style={{
          transform: `translate(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px)`,
          transition: hover
            ? "transform 160ms var(--settle), background-color 220ms ease"
            : `transform ${ms}ms cubic-bezier(.34,1.56,.64,1), background-color 220ms ease`,
        }}
        onClick={() => {
          setSent((v) => !v);
        }}
      >
        <i className="mb-dot" aria-hidden />
        <span
          className="mb-label"
          style={{
            transform: `translate(${(offset.x * 0.28).toFixed(1)}px, ${(offset.y * 0.28).toFixed(1)}px)`,
            transition: hover
              ? "transform 140ms ease"
              : `transform ${ms}ms cubic-bezier(.34,1.56,.64,1)`,
          }}
        >
          {sent
            ? lang === "zh"
              ? "已预约"
              : "Reserved"
            : lang === "zh"
              ? "靠近感受磁吸"
              : "Hover & Press"}
        </span>
      </button>
    </div>
  );
}
