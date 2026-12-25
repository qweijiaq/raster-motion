"use client";
import React, { useState } from "react";

export function GuidePausePillDemo({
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
      data-craft="guide-pause-pill"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="guide-pause-pill"] .track i{transition-duration:min(var(--ms),150ms);transition-timing-function:linear}[data-craft="guide-pause-pill"] .bars i:last-child{background:var(--ink)}'
        }
      </style>
      <section className="surface">
        <div className="row">
          <strong>{t("导览", "Tour")}</strong>
          <span>{Math.min(4, 1 + Math.floor(step / 15))} / 4</span>
        </div>
        <div className="bars" aria-hidden>
          {[0, 1, 2, 3]
            .map((i) =>
              Math.min(100, Math.max(8, ((step - i * 15) * 100) / 15)),
            )
            .map((x, i) => (
              <i
                key={i}
                style={{
                  transform: "scaleY(" + x / 100 + ")",
                  transitionDelay: ms ? i * 14 + "ms" : "0ms",
                }}
              />
            ))}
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
            setN(0);
          } else {
            if (n >= 2) setStep(0);
            setN(1);
          }
        }}
      >
        {on
          ? t("暂停", "Pause")
          : n >= 2
            ? t("重新开始", "Restart")
            : step
              ? t("继续", "Resume")
              : t("开始", "Start")}
      </button>
    </div>
  );
}
