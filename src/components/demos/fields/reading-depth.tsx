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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 260) / speedScale;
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
        data-study="reading-depth"
        data-folio="leaf "
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>§ 04</b>
            {(cn ? ["导读", "精读"] : ["Guide", "Deep read"]).map((s, i) => (
              <button
                key={i}
                className={n === i ? "rf-action" : ""}
                onClick={() => N(i)}
                aria-pressed={n === i}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="rm-h">{t("视觉间距", "Optical spacing")}</div>
          <div
            key={n}
            className="rm-body rm-reveal"
            style={{ height: "33cqw", paddingTop: "3cqw" }}
          >
            {n
              ? t(
                  "字形的外轮廓会影响留白。比如 A 和 V 斜边相对，字框往往需要更靠近。",
                  "Letter shapes affect spacing. The diagonal edges of A and V often need a tighter fit.",
                )
              : t("相等的间距看起来未必相等。", "Equal gaps can look uneven.")}
          </div>
        </div>
      </div>
    </div>
  );
}
