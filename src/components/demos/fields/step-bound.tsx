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
  function printArt(i: number) {
    return <PrintPlate index={i + 9} mono={alt} />;
  }

  const ease = "var(--dur) var(--flow)";
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");
  const value = 2 + n;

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
        data-study="step-bound"
        data-folio="dials stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ textAlign: "center" }}>
          <div style={{ position: "relative", height: "32cqw" }}>
            {arr(4).map((i) => (
              <div
                key={i}
                style={{
                  width: "21cqw",
                  height: "27cqw",
                  position: "absolute",
                  left: "50%",
                  background: "var(--rm-panel)",
                  padding: "1.3cqw",

                  transform:
                    "translateX(-50%) rotate(" +
                    (i - (value - 1) / 2) * 13 +
                    "deg) translateY(" +
                    (i < value ? "0" : "-4cqw") +
                    ")",
                  transformOrigin: "center 120%",
                  opacity: i < value ? 1 : 0,
                  transition: "opacity " + ease + ",transform " + ease,
                }}
              >
                {printArt(2)}
              </div>
            ))}
          </div>
          <div className="rm-row" style={{ width: "54cqw" }}>
            <button
              aria-label={t("减少", "Decrease")}
              disabled={value === 1}
              className="rf-square"
              onClick={() => N(n - 1)}
            >
              −
            </button>
            <b aria-live="polite" className="rf-title" key={n}>
              <span className="rm-reveal" style={{ display: "inline-block" }}>
                {pad(value)}
              </span>
            </b>
            <button
              aria-label={t("增加", "Increase")}
              disabled={value === 4}
              className="rf-square"
              onClick={() => N(n + 1)}
            >
              +
            </button>
          </div>
          <span>{t("印刷份数", "Print copies")}</span>
        </div>
      </div>
    </div>
  );
}
