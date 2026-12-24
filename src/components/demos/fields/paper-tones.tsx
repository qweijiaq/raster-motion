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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 320) / speedScale;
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
  const ease = "var(--dur) var(--flow)";
  const colors = alt
    ? [
        ["#fff", "#111"],
        ["#ddd", "#222"],
        ["#222", "#eee"],
      ]
    : [
        ["#fffef7", "#24281e"],
        ["#f6dea7", "#382819"],
        ["#203c39", "#fcf8dc"],
      ];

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
        data-study="paper-tones"
        data-folio="leaf sky"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          style={{
            width: "76%",
            padding: "6cqw",
            background: colors[n][0],
            color: colors[n][1],
            transition: "background " + ease + ",color " + ease,
            boxShadow: "0 2cqw 4cqw #0001",
          }}
        >
          <div className="rf-bar">
            {(cn ? ["纸白", "暖砂", "松夜"] : ["White", "Sand", "Pine"]).map(
              (s, i) => (
                <button
                  key={s}
                  onClick={() => N(i)}
                  aria-pressed={n === i}
                  style={{
                    fontWeight: n === i ? 700 : 400,
                    textDecoration: n === i ? "underline" : "none",
                    textUnderlineOffset: "1cqw",
                  }}
                >
                  {s}
                </button>
              ),
            )}
          </div>
          <div className="rm-body" style={{ fontSize: "5cqw" }}>
            {t(
              "风吹过松林，光落在翻开的书页上。",
              "As the pines stirred, light fell on the open book.",
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
