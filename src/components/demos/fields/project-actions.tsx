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
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const [label, L] = useState("");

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
        data-study="project-actions"
        data-folio="night type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div style={{ height: "25cqw", display: "flex", alignItems: "end" }}>
            {arr(12).map((i) => (
              <span
                key={i}
                style={{
                  width: "7%",
                  height: ((i % 4) + 1) * 22 + "%",
                  marginRight: "1%",
                  background: n ? accent : ink,
                  transform: n ? "skewX(-16deg)" : "none",
                  transition:
                    "transform " + ease + ", background-color " + ease,
                  transitionDelay: i * ms * 0.023 + "ms",
                }}
              />
            ))}
          </div>
          <div
            className="rm-row"
            onPointerEnter={() => N(1)}
            onFocus={() => N(1)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) N(0);
            }}
            style={{ height: "17cqw" }}
          >
            <button aria-expanded={!!n} className="rm-h" onClick={() => N(1)}>
              Raster
            </button>
            <div
              inert={!n}
              style={{
                opacity: n,
                transition: "transform " + ease + ", opacity " + ease,
                transform: n ? "none" : "translateX(-5cqw)",
              }}
            >
              <button onClick={() => L("raster.example")}>
                {t("访问", "Visit")} ↗
              </button>
              　
              <button onClick={() => L("src/index.ts")}>
                {t("代码", "Code")}
              </button>
            </div>
          </div>
          <div style={{ height: "5cqw" }}>
            {label || t("聚焦项目名", "Focus the title")}
          </div>
        </div>
      </div>
    </div>
  );
}
