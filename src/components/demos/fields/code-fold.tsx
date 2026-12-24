"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");
  const page = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = page.current!;
    el.scrollTo({
      top: n ? el.scrollHeight : 0,
      behavior: ms ? "smooth" : "instant",
    });
  }, [n]);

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
        data-study="code-fold"
        data-folio="night"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>palette.ts</b>
            <span>12 {t("行", "lines")}</span>
          </div>
          <div
            ref={page}
            style={{
              height: n ? "44cqw" : "28cqw",
              transition: "height var(--dur) var(--flow)",
              fontFamily: "monospace",
              overflowY: n ? "auto" : "hidden",
              overscrollBehavior: "contain",
              lineHeight: "7cqw",
            }}
          >
            {arr(12).map((i) => (
              <div
                key={i}
                aria-hidden={!n && i >= 4}
                style={{
                  opacity: n || i < 4 ? 1 : 0,
                  userSelect: !n && i >= 4 ? "none" : "auto",
                  transition: "opacity var(--dur) var(--flow)",
                }}
              >
                <span style={{ color: accent }}>{pad(i + 1)}　</span>const hue
                {i} = {i * 30};
              </div>
            ))}
          </div>
          <button
            className="rf-action"
            aria-expanded={!!n}
            onClick={() => N(1 - n)}
          >
            {n
              ? t("↑ 收起代码", "↑ Collapse code")
              : t("↓ 展开其余 8 行", "↓ Show 8 more")}
          </button>
        </div>
      </div>
    </div>
  );
}
