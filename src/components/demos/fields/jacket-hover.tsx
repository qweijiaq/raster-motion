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
    return <PrintPlate index={i + 10} mono={alt} />;
  }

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
        data-study="jacket-hover"
        data-folio="stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rm-row" style={{ width: "86%" }}>
          <div style={{ width: "43%" }}>
            {(cn
              ? ["圆的秩序", "海上来信", "光与影", "松林"]
              : ["Orbits", "Sea mail", "Shadows", "Pines"]
            ).map((s, i) => (
              <button
                className="rm-row"
                style={{
                  width: "100%",
                  height: "12cqw",
                  opacity: n === i ? 1 : 0.65,
                  fontSize: "4cqw",
                  fontWeight: n === i ? 650 : 400,
                  transform: n === i ? "translateX(2cqw)" : "none",
                  transition: "transform " + ease,
                }}
                key={s}
                onPointerEnter={() => N(i)}
                onFocus={() => N(i)}
                onClick={() => N(i)}
                aria-pressed={i === n}
              >
                <span>{pad(i + 1)}</span>
                {s}
              </button>
            ))}
          </div>
          <button
            aria-label={t("下一本", "Next cover")}
            style={{
              width: "42cqw",
              height: "53cqw",
              boxShadow: "0 3cqw 5cqw #0002",
              overflow: "hidden",
            }}
            onClick={() => N((n + 1) % 4)}
          >
            <div
              style={{
                height: "100%",
                transition: "transform " + ease,
                transform: "translateY(-" + n * 100 + "%)",
              }}
            >
              {arr(4).map((i) => (
                <div key={i} style={{ height: "100%" }}>
                  {printArt(i)}
                </div>
              ))}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
