"use client";
import React, { useState } from "react";

export function CloneNodeWireDemo({
  lang = "zh",
  sceneId = "light",
  duration = 490,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const [n, setN] = useState(0);
  const on = n === 1;

  return (
    <div
      data-craft="clone-node-wire"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="clone-node-wire"] .scene{position:relative;width:75cqw;height:32cqw;display:flex;align-items:center;justify-content:space-between} [data-craft="clone-node-wire"] .node{z-index:1;min-width:20cqw;position:relative;padding:2.8cqw 2cqw;text-align:center;font-weight:560;background:var(--paper);border-radius:2.8cqw;box-shadow:var(--lift-shadow);transition:transform var(--move),opacity var(--move)} [data-craft="clone-node-wire"] svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible} [data-craft="clone-node-wire"] path{transition:stroke-dashoffset var(--move)}'
        }
      </style>
      <div className="scene" aria-live="polite">
        <svg
          viewBox="0 0 300 128"
          aria-hidden
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M44 64 C160 64 148 32 220 32" />
          <path
            d="M44 64 C160 64 148 96 220 96"
            stroke="var(--signal-ink)"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={on ? 0 : 1}
          />
        </svg>
        <b className="node">A</b>
        <b className="node" style={{ transform: "translateY(-8cqw)" }}>
          {t("文稿", "Draft")}
        </b>
        <b
          className="node"
          style={{
            position: "absolute",
            right: 0,
            opacity: n,
            transform: on ? "translateY(8cqw)" : "translateY(-8cqw)",
          }}
        >
          {t("副本", "Copy")}
        </b>
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("移除副本", "Remove copy") : t("带线复制", "Duplicate")}
      </button>
    </div>
  );
}
