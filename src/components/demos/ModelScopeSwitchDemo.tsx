"use client";
import React, { useState } from "react";

export function ModelScopeSwitchDemo({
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
  const [n, setN] = useState(1);

  const values = ["120 ms", "340 ms", "920 ms"];
  const value = values[n];
  const options = [t("轻量", "Light"), t("均衡", "Auto"), t("深度", "Deep")];
  return (
    <div
      data-craft="model-scope-switch"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <div className="row">
          <strong key={n} className="digits appear">
            {value}
          </strong>
          <small>{t("预计延迟", "Budget")}</small>
        </div>
        <div className="bars" aria-hidden>
          {Array.from({ length: 10 }, (_, i) =>
            i < [2, 5, 10][n] ? 85 : 8,
          ).map((x, i) => (
            <i
              key={i}
              style={{
                transform: "scaleY(" + x / 100 + ")",
                transitionDelay: ms ? i * 14 + "ms" : "0ms",
              }}
            />
          ))}
        </div>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("对比不同模式的响应预算", "Compare response budgets")}
        style={
          { "--count": options.length, "--index": n } as React.CSSProperties
        }
      >
        <i aria-hidden />
        {options.map((v, i) => (
          <button
            type="button"
            key={v}
            aria-pressed={n === i}
            onClick={() => setN(i)}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
