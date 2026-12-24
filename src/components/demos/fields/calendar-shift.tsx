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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 220) / speedScale;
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
    "--flow": "cubic-bezier(.16,1,.3,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");
  const y = 2026 + Math.floor(n / 12),
    m = ((n % 12) + 12) % 12,
    offset = new Date(y, m, 1).getDay(),
    days = new Date(y, m + 1, 0).getDate();
  const [day, D] = useState(14),
    [dir, R] = useState(1);
  function shift(k: number) {
    R(k);
    N(n + k);
    D(Math.min(day, new Date(y, m + k + 1, 0).getDate()));
  }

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
        data-study="calendar-shift"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          style={{
            width: "72%",
            height: "62cqw",
            padding: "4cqw",
            background: bg,
            borderRadius: "2cqw",
          }}
        >
          <div className="rm-row">
            <b aria-live="polite" style={{ fontSize: "5cqw" }}>
              {y} / {pad(m + 1)}
            </b>
            <button
              aria-label={t("上月", "Previous month")}
              className="rf-square"
              style={{ marginLeft: "auto" }}
              onClick={() => shift(-1)}
            >
              ‹
            </button>
            <button
              aria-label={t("下月", "Next month")}
              className="rf-square"
              onClick={() => shift(1)}
            >
              ›
            </button>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7,1fr)",
              textAlign: "center",
              marginBlock: "1cqw",
              opacity: 0.75,
            }}
          >
            {Array.from(t("日一二三四五六", "SMTWTFS")).map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
          <div
            key={n}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7,1fr)",
              gridAutoRows: "6.8cqw",
              animation:
                (dir > 0 ? "rf-next" : "rf-prev") +
                " var(--dur) cubic-bezier(.22,1,.36,1) both",
            }}
          >
            {arr(days).map((i) => (
              <button
                key={i}
                onClick={() => D(i + 1)}
                aria-pressed={day === i + 1}
                style={{
                  gridColumn: i === 0 ? offset + 1 : undefined,
                  textAlign: "center",
                  borderRadius: "1cqw",
                  background: day === i + 1 ? accent : "transparent",
                  color: day === i + 1 ? bg : ink,
                  transform: day === i + 1 ? "scale(1.04)" : "none",
                  transition:
                    "background-color 180ms cubic-bezier(.22,1,.36,1), color 180ms cubic-bezier(.22,1,.36,1), transform 180ms cubic-bezier(.22,1,.36,1)",
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <style>
            {
              "@keyframes rf-next{from{opacity:0;transform:translateX(5cqw) scale(.985)}}@keyframes rf-prev{from{opacity:0;transform:translateX(-5cqw) scale(.985)}}"
            }
          </style>
        </div>
      </div>
    </div>
  );
}
