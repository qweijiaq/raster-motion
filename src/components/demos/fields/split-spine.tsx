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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 520) / speedScale;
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
  const cut = [3, 2, 4][n];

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
        data-study="split-spine"
        data-folio="stock"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>
              {t("卷一", "Vol. I")}　01–{pad(cut)}
            </b>
            <b>
              {t("卷二", "Vol. II")}　{pad(cut + 1)}–06
            </b>
          </div>
          <div
            style={{
              display: "flex",
              height: "32cqw",
              gap: "1cqw",
              marginBottom: "5cqw",
            }}
          >
            {arr(6).map((i) => (
              <div
                key={i}
                style={{
                  position: "relative",
                  width: "11cqw",
                  transform: "translateX(" + (i < cut ? 0 : 7) + "cqw)",
                  background: i < cut ? ink : accent,
                  color: bg,
                  transition: "transform " + ease + ",background " + ease,
                  transitionDelay: Math.max(0, i - cut) * ms * 0.035 + "ms",
                  boxShadow:
                    "inset .8cqw 0 #fff2,inset -.7cqw 0 #0002,0 1cqw 1cqw #0002",
                  paddingTop: "3cqw",
                  textAlign: "center",
                  borderRadius: ".7cqw",
                  fontWeight: 600,
                }}
              >
                {pad(i + 1)}
                <div style={{ marginTop: "13cqw" }}>Ⅲ</div>
              </div>
            ))}
          </div>
          <div className="rm-row">
            {[3, 2, 4].map((x, i) => (
              <button
                key={i}
                onClick={() => N(i)}
                aria-pressed={n === i}
                className={n === i ? "rf-action" : ""}
              >
                {t("第 " + x + " 章后", "After " + x)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
