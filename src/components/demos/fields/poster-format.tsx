"use client";
import { PrintPlate } from "../PrintPlate";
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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 360) / speedScale;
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
  function printArt(i: number) {
    return <PrintPlate index={i + 5} mono={alt} />;
  }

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
        data-study="poster-format"
        data-folio="stock"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ display: "grid", justifyItems: "center" }}>
          <div
            style={{
              height: "45cqw",
              width: [36, 45, 78][n] + "cqw",
              position: "relative",
              overflow: "hidden",
              transition: "width " + ease,
              boxShadow: "0 2cqw 5cqw #0002",
            }}
          >
            {printArt(1)}
            <b
              style={{
                color: alt ? "#111" : "#fff",
                position: "absolute",
                inset: "0",
                display: "grid",
                placeItems: "center",
                fontSize: "6cqw",
                letterSpacing: "-.05em",
                textShadow: "0 1px 6px #0005",
              }}
            >
              {t("潮汐之间", "The Tide")}
            </b>
          </div>
          <div className="rm-row" style={{ marginTop: "4cqw", width: "62cqw" }}>
            {["4:5", "1:1", "26:15"].map((s, i) => (
              <button
                key={s}
                aria-pressed={i === n}
                className={i === n ? "rf-action" : ""}
                onClick={() => N(i)}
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
