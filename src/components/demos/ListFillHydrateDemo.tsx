"use client";
import React, { useState } from "react";

export function ListFillHydrateDemo({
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
  const rows = [
    t("01　基线网格", "Baseline grid"),
    t("02　色彩与层次", "Color and hierarchy"),
    t("03　动效曲线", "Easing"),
  ];
  return (
    <div
      data-craft="list-fill-hydrate"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="list-fill-hydrate"] .line{padding-block:1.65cqw;color:var(--sub);transition:opacity var(--move),transform var(--move)}[data-craft="list-fill-hydrate"] .line{position:relative}[data-craft="list-fill-hydrate"] .line:before{content:"";position:absolute;top:42%;height:1.6cqw;width:55%;background:var(--tone);border-radius:1cqw;transition:opacity var(--move);transition-delay:inherit}[data-craft="list-fill-hydrate"][data-state="1"] .line:before{opacity:0}[data-craft="list-fill-hydrate"] .line:nth-child(2):before{width:80%}'
        }
      </style>
      <section className="surface">
        <button
          type="button"
          aria-label={t("让目录填进占位行", "Fill the table of contents")}
          aria-expanded={on}
          className="row"
          style={{ background: "transparent", padding: 0 }}
          onClick={() => setN(1 - n)}
        >
          <strong>{t("目录", "Contents")}</strong>
          <span className="accent" style={{ fontSize: "4.8cqw" }}>
            {on ? "↺" : "→"}
          </span>
        </button>
        <div>
          {rows.map((v, i) => (
            <div
              key={i}
              style={{ transitionDelay: i * ms * 0.18 + "ms" }}
              className="line"
            >
              <span
                style={{
                  opacity: n,
                  transition: "opacity var(--move)",
                  transitionDelay: "inherit",
                }}
              >
                {v}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
