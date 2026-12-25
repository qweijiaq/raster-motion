"use client";
import React, { useState } from "react";

export function SummaryCancelStopDemo({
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
  const on = n === 1;
  const [step, setStep] = useState(0);
  React.useEffect(() => {
    if (!on) return;
    const timer = setInterval(() => setStep((v) => Math.min(60, v + 1)), 150);
    return () => clearInterval(timer);
  }, [on]);
  React.useEffect(() => {
    if (step === 60) setN(3);
  }, [step]);
  return (
    <div
      data-craft="summary-cancel-stop"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="summary-cancel-stop"] .track i{transition-duration:min(var(--ms),150ms);transition-timing-function:linear}[data-craft="summary-cancel-stop"] .bars i:last-child{background:var(--ink)}'
        }
      </style>
      <section className="surface">
        <div className="row">
          <strong>{t("生成摘要", "Summary")}</strong>
          <span>{Math.floor((step * 100) / 60)}%</span>
        </div>
        <div className="track">
          <i style={{ transform: "scaleX(" + step / 60 + ")" }} />
        </div>
      </section>
      <button
        className="action"
        type="button"
        onClick={() => {
          if (on) {
            setN(2);
          } else {
            if (n >= 2) setStep(0);
            setN(1);
          }
        }}
      >
        {on
          ? t("中止", "Stop")
          : n >= 2
            ? t("重新开始", "Restart")
            : step
              ? t("继续", "Resume")
              : t("开始", "Start")}
      </button>
    </div>
  );
}
