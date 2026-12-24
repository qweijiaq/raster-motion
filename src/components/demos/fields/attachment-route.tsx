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
    "--flow": "cubic-bezier(.28,.08,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";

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
        data-study="attachment-route"
        data-folio="night wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <svg viewBox="0 0 100 46" width="100%" aria-hidden>
            <g
              style={{
                transformOrigin: "50px 22px",
                transform: n ? "rotate(-135deg)" : "none",
                transition: "transform " + ease,
              }}
            >
              <path
                d="M50 4V39M34 23L50 39 66 23"
                stroke={accent}
                strokeWidth="5"
                fill="none"
              />
            </g>
          </svg>
          {["Atlas.pdf", "atlas.example"].map((s, i) => (
            <button
              key={i}
              className="rm-row"
              onClick={() => N(i)}
              onFocus={() => N(i)}
              onPointerEnter={() => N(i)}
              style={{ width: "100%", height: "10cqw", fontWeight: 600 }}
            >
              {s}
              <span
                style={{
                  color: accent,
                  opacity: n === i ? 1 : 0,
                  transition: "opacity " + ease,
                }}
              >
                {i ? t("外部链接 ↗", "Visit ↗") : t("下载 ↓", "Download ↓")}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
