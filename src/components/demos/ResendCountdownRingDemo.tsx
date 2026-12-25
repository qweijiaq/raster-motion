"use client";
import React, { useState } from "react";

export function ResendCountdownRingDemo({
  lang = "zh",
  sceneId = "light",
  duration = 370,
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

  React.useEffect(() => {
    if (!n) return;
    const id = setTimeout(() => setN((v) => v - 1), 1000);
    return () => clearTimeout(id);
  }, [n]);
  return (
    <div
      data-craft="resend-countdown-ring"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="resend-countdown-ring"] .timer{display:grid;place-items:center;width:32cqw;aspect-ratio:1;position:relative}[data-craft="resend-countdown-ring"] svg{position:absolute;inset:0;fill:none;stroke-width:6;stroke-linecap:round;transform:rotate(-90deg)}[data-craft="resend-countdown-ring"] circle{transition:stroke-dashoffset var(--move)}'
        }
      </style>
      <div className="timer">
        <svg viewBox="0 0 100 100" aria-hidden>
          <circle cx="50" cy="50" r="46" stroke="var(--sub)" opacity=".22" />
          <circle
            cx="50"
            cy="50"
            r="46"
            pathLength="5"
            stroke="currentColor"
            strokeDasharray="5"
            strokeDashoffset={5 - n}
          />
        </svg>
        <b className="digits" aria-live="polite">
          {n || 5}
          <small> s</small>
        </b>
      </div>
      <button
        type="button"
        className="action"
        disabled={n > 0}
        onClick={() => setN(5)}
      >
        {n ? t("稍后重试", "Please wait") : t("重新发送", "Resend")}
      </button>
    </div>
  );
}
