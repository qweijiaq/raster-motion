"use client";
import React, { useState } from "react";

export function ImageInlineInsertDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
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
      data-craft="image-inline-insert"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <strong>{t("日照变化", "Daylight")}</strong>
        <div className="fold" data-show={on} inert={!on}>
          <div>
            <div>
              <svg
                viewBox="0 0 240 76"
                style={{ display: "block", width: "100%" }}
                role="img"
                aria-label={t("山间日出", "Sunrise")}
              >
                <circle cx="151" cy="20" r="16" fill="var(--signal-ink)" />
                <path
                  fill="var(--tone)"
                  d="M0 71L64 12L130 57L197 24L240 61V76H0Z"
                />
                <path
                  fill="currentColor"
                  d="M0 72L90 30L126 51L178 39L240 70V76H0Z"
                />
              </svg>
            </div>
          </div>
        </div>
        <p>{t("六点，光越过了山脊。", "At six, light crossed the ridge.")}</p>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("移除图形", "Remove") : t("插入图形", "Insert figure")}
      </button>
    </div>
  );
}
