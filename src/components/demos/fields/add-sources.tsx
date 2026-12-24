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
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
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
        data-study="add-sources"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("海岸专题", "Coastal study")}</b>
            <span className="rm-h rm-reveal" key={n}>
              {pad(arr(3).filter((i) => n & (1 << i)).length)}
            </span>
          </div>
          {(cn
            ? ["北海岸线", "潮汐观察", "港口档案"]
            : ["North coast", "Tidal notes", "Harbor log"]
          ).map((s, i) => {
            const on = !!(n & (1 << i));
            return (
              <button
                aria-pressed={on}
                key={i}
                className="rm-row"
                onClick={() => N(n ^ (1 << i))}
                style={{ width: "100%", height: "12cqw" }}
              >
                <span>{s}</span>
                <span
                  style={{
                    transition: "transform " + ease,
                    color: accent,
                    transform: on ? "translateX(-2cqw)" : "none",
                  }}
                >
                  {on ? t("✓ 已加入", "✓ Added") : t("＋ 加入", "+ Add")}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
