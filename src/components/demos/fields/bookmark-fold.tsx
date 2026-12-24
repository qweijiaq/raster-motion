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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 340) / speedScale;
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
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const pad = (i: number) => String(i).padStart(2, "0");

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
        data-study="bookmark-fold"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" style={{ height: "57cqw" }}>
          <div className="rm-row" style={{ marginBottom: "3cqw" }}>
            <b>{t("书签", "Bookmarks")}　05</b>
            <button
              aria-expanded={!!n}
              onClick={() => N(1 - n)}
              className="rf-action"
            >
              {n ? t("收起", "Collapse") : "+ 3"}
            </button>
          </div>
          {(cn
            ? ["序曲", "抵达", "旧车站", "河的另一边", "尾声"]
            : ["Prelude", "Arrival", "Old station", "Across the river", "Coda"]
          ).map((s, i) => (
            <div
              key={i}
              aria-hidden={i > 1 && !n}
              className="rm-row"
              style={{
                height: "9cqw",
                opacity: i < 2 || n ? 1 : 0,
                transform: i < 2 || n ? "none" : "translateY(-3cqw)",
                transition:
                  "all " +
                  ease +
                  " " +
                  (n ? Math.max(0, i - 2) * ms * 0.12 : 0) +
                  "ms",
              }}
            >
              <svg width="3cqw" viewBox="0 0 10 15">
                <path d="M0 0H10V15L5 11 0 15Z" fill={accent} />
              </svg>
              <b style={{ marginRight: "auto" }}>{s}</b>
              {pad(i * 13 + 2)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
