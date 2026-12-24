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
        data-study="tag-remainder"
        data-folio="board dials"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" style={{ height: "42cqw" }}>
          <div className="rm-h">{t("街角的招牌", "Street signs")}</div>
          <div
            style={{
              display: "flex",
              gap: "3cqw",
              alignItems: "baseline",
              marginBlock: "5cqw",
            }}
          >
            {t("城市　排版　颜色", "City　Type　Color")}
            <button
              aria-expanded={!!n}
              className="rf-action"
              onClick={() => N(1 - n)}
            >
              {n ? "− 4" : "+ 4"}
            </button>
          </div>
          <div
            aria-hidden={!n}
            style={{
              opacity: n,
              transform: n ? "none" : "translateX(5cqw)",
              transition: "transform " + ease + ", opacity " + ease,
            }}
          >
            {t("书法　街道　历史　商业", "Script　Roads　History　Trade")}
          </div>
        </div>
      </div>
    </div>
  );
}
