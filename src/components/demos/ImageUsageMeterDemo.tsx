"use client";
import React, { useState } from "react";

export function ImageUsageMeterDemo({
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

  const count = [4, 11, 19][n];
  const options = [
    t("轻载", "Light"),
    t("常规", "Normal"),
    t("近满", "Near limit"),
  ];
  return (
    <div
      data-craft="image-usage-meter"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <div className="row">
          <b className="digits">
            {count * 5}
            <small> / 100</small>
          </b>
          <small className={n === 2 ? "accent" : ""}>
            {t("剩余", "Left")} {100 - count * 5}
          </small>
        </div>
        <div style={{ display: "flex", gap: ".6cqw" }}>
          {Array.from({ length: 20 }, (_, i) => (
            <i
              key={i}
              style={{
                height: "9cqw",
                flex: 1,
                borderRadius: ".6cqw",
                background:
                  i >= count
                    ? "var(--tone)"
                    : i >= 17
                      ? "var(--signal-ink)"
                      : "var(--ink)",
                transition: "background var(--move)",
                transitionDelay: ms ? Math.abs(count - i) * 9 + "ms" : "0s",
              }}
            />
          ))}
        </div>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("试算图片配额", "Estimate image usage")}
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
