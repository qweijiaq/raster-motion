"use client";
import React, { useState } from "react";

export function PromptJoinMergeDemo({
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
      data-craft="prompt-join-merge"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="prompt-join-merge"] .scene{position:relative;width:75cqw;height:32cqw;display:flex;align-items:center;justify-content:space-between} [data-craft="prompt-join-merge"] .node{z-index:1;min-width:20cqw;position:relative;padding:2.8cqw 2cqw;text-align:center;font-weight:560;background:var(--paper);border-radius:2.8cqw;box-shadow:var(--lift-shadow);transition:transform var(--move),opacity var(--move)} [data-craft="prompt-join-merge"] svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible} [data-craft="prompt-join-merge"] path{transition:stroke-dashoffset var(--move)}[data-craft="prompt-join-merge"] .float{left:50%;translate:-50% 0;white-space:nowrap;opacity:0;transform:scale(.8);z-index:2} [data-craft="prompt-join-merge"][data-state="1"] .node:first-child{transform:translateX(26cqw) scale(.8);opacity:0} [data-craft="prompt-join-merge"][data-state="1"] .node:nth-child(2){transform:translateX(-26cqw) scale(.8);opacity:0} [data-craft="prompt-join-merge"][data-state="1"] .float{opacity:1;transform:none;transition-delay:calc(var(--ms)*.32)}'
        }
      </style>
      <div className="scene" aria-live="polite">
        <b className="node">{t("低对比", "Soft")}</b>
        <b className="node">{t("柔光", "Light")}</b>
        <b className="message float">{t("低对比柔光", "Soft light")}</b>
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("拆开", "Split") : t("拼合提示", "Join")}
      </button>
    </div>
  );
}
