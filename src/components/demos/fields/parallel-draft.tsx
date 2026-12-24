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
        data-study="parallel-draft"
        data-folio="night"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("版本对照", "Versions")}</b>
            <button className="rf-action" onClick={() => N(1 - n)}>
              ⇄ {t("交换", "Swap")}
            </button>
          </div>
          <div style={{ display: "flex", gap: "3cqw" }}>
            {[0, 1].map((i) => (
              <div
                key={i}
                style={{
                  width: "38cqw",
                  background: i ? ink : "var(--rm-panel)",
                  color: i ? bg : ink,
                  padding: "4cqw",
                  height: "38cqw",
                  transform: "translateX(" + (n ? (i ? -41 : 41) : 0) + "cqw)",
                  transition: "transform " + ease,
                }}
              >
                <b>V. 0{i + 1}</b>
                <div
                  className="rm-body"
                  style={{ fontSize: "3.8cqw", marginTop: "3cqw" }}
                >
                  {i
                    ? t("云散了，山露出来。", "Clouds fade. Peaks appear.")
                    : t("云散后能看见山。", "The sky clears over the hills.")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
