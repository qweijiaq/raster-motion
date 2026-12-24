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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 240) / speedScale;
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
  const [pending, P] = useState(0);
  useEffect(() => {
    if (pending === 1 || pending === 2) {
      const id = setTimeout(() => {
        if (pending === 1) N((v) => v + 1);
        P(pending === 1 ? 0 : 3);
      }, 650);
      return () => clearTimeout(id);
    }
  }, [pending]);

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
        data-study="refresh-proof"
        data-folio="night dials"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div
            key={n}
            className="rm-reveal"
            style={{
              height: "29cqw",
              background: ink,
              color: bg,
              fontSize: "13cqw",
              letterSpacing: ".13em",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {Array.from(["AX5K", "M8QT", "B7RY"][n % 3]).map((s, i) => (
              <span
                key={i}
                style={{ transform: "rotate(" + (i % 2 ? -9 : 11) + "deg)" }}
              >
                {s}
              </span>
            ))}
          </div>
          <div className="rm-row" style={{ height: "12cqw" }}>
            <button
              disabled={pending === 1 || pending === 2}
              onClick={() => P(1)}
              className="rf-action"
            >
              {t("换一张", "Refresh")} ↻
            </button>
            <button
              disabled={pending === 1 || pending === 2}
              onClick={() => P(2)}
            >
              {t("模拟失败", "Fail")}
            </button>
          </div>
          <div role="status" style={{ height: "6cqw" }}>
            {pending === 3
              ? t("换图失败，请重试", "Try again")
              : pending
                ? "…"
                : t("演示样图", "Sample only")}
          </div>
        </div>
      </div>
    </div>
  );
}
