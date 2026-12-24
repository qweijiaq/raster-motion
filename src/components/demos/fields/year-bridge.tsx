"use client";
import React, { useEffect, useRef, useState } from "react";
export type Props = {
  lang?: "en" | "zh";
  sceneId?: string;
  params?: Record<string, number>;
  speedScale?: number;
  reducedMotion?: boolean;
};
export default function Field({
  lang = "zh",
  sceneId = "print",
  params = {},
  speedScale = 1,
  reducedMotion = false,
}: Props) {
  const cn = lang === "zh",
    alt = sceneId === "mono";
  const [os, setOs] = useState(false);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setOs(m.matches);
    read();
    m.addEventListener("change", read);
    return () => m.removeEventListener("change", read);
  }, []);
  const ms = os || reducedMotion ? 0 : (params.duration ?? 300) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const pad = (i: number) => String(i).padStart(2, "0");
  const dates = ["12.22 — 12.28", "12.29 — 01.04", "01.05 — 01.11"];

  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "4/3",
        containerType: "inline-size",
      }}
    >
      <div
        ref={box}
        className="rm-field"
        data-study="year-bridge"
        data-folio="night type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("周报", "Weekly")}</b>
            <span>{dates[n]}</span>
          </div>
          <div
            key={n}
            className="rm-reveal"
            aria-live="polite"
            style={{
              fontSize: "15cqw",
              fontWeight: 600,
              letterSpacing: "-.07em",
              lineHeight: 1.3,
            }}
          >
            {n ? 2026 : 2025}{" "}
            <span style={{ color: accent, fontSize: "8cqw" }}>
              W{n ? pad(n) : 52}
            </span>
          </div>
          <div className="rm-row" style={{ marginTop: "6cqw" }}>
            <button
              className="rf-action"
              disabled={!n}
              onClick={() => N(n - 1)}
            >
              ← {t("上周", "Prev")}
            </button>
            <button
              className="rf-action"
              disabled={n === 2}
              onClick={() => N(n + 1)}
            >
              {t("下周", "Next")} →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
