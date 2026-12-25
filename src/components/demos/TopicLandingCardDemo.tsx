"use client";
import React, { useState } from "react";

export function TopicLandingCardDemo({
  lang = "zh",
  sceneId = "light",
  duration = 415,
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
  const labels = [t("光线", "Light"), t("构图", "Framing"), t("色调", "Tone")];
  return (
    <div
      data-craft="topic-landing-card"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="topic-landing-card"] .display{position:relative;width:76cqw;height:33cqw;display:flex;align-items:center;justify-content:center;perspective:150cqw} [data-craft="topic-landing-card"] .tile{position:absolute;width:21cqw;height:28cqw;padding:2.5cqw;display:flex;flex-direction:column;justify-content:space-between;border-radius:2cqw;box-shadow:var(--lift-shadow);background:var(--paper);font-weight:580;transform-origin:50% 90%;transition:transform var(--move),width var(--move),opacity var(--move)} [data-craft="topic-landing-card"] .tile:nth-child(2){background:var(--ink);color:var(--paper)} [data-craft="topic-landing-card"] .tile:nth-child(3){background:#c83423;color:#fff}'
        }
      </style>
      <div className="display">
        <div
          className="tile"
          style={{
            width: "42cqw",
            transform: on ? "translateX(-15cqw)" : "none",
          }}
        >
          <span className="digits">03</span>
          {t("光与影", "Light and shadow")}
        </div>
        <div
          className="stack float"
          style={{
            right: "7cqw",
            opacity: n,
            transform: on ? "none" : "translateX(-8cqw)",
          }}
        >
          {labels.map((l) => (
            <b key={l}>{l}</b>
          ))}
        </div>
      </div>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("收起", "Close") : t("展开目录", "Contents")}
      </button>
    </div>
  );
}
