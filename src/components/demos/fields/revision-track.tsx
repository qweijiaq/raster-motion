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
  const phrases = cn
    ? ["忽然", "悄悄", "渐渐"]
    : ["suddenly", "quietly", "slowly"];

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
        data-study="revision-track"
        data-folio="night"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            {t("版本记录", "Versions")}
            <span>2026 / 10</span>
          </div>
          <div
            className="rm-body"
            style={{ height: "27cqw", fontSize: "5.6cqw" }}
          >
            {t("天色", "The sky ")}
            <span
              key={n}
              style={{ display: "inline-block", color: accent }}
              className="rm-reveal rm-lit"
            >
              {phrases[n]}
            </span>
            {t("暗了，渡口亮起第一盏灯。", " darkened by the pier.")}
          </div>
          <div className="rm-row">
            {["08:12", "11:24", "17:03"].map((s, i) => (
              <button
                key={s}
                className={n === i ? "rf-action" : ""}
                onClick={() => N(i)}
                aria-pressed={n === i}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
