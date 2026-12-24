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
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  function printArt(i: number) {
    return <PrintPlate index={i + 9} mono={alt} />;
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
        data-study="density-lock"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" style={{ height: "59cqw" }}>
          <div className="rm-row" style={{ marginBottom: "3cqw" }}>
            <b>{t("资料库", "Library")}</b>
            <button
              className="rf-action"
              aria-pressed={!!n}
              onClick={() => N(1 - n)}
            >
              {n ? t("舒适", "Roomy") : t("紧凑", "Compact")} ↕
            </button>
          </div>
          {(cn
            ? ["构成的秩序", "潮汐的节奏", "光的方向", "林间步道", "回旋曲"]
            : [
                "Composition",
                "Tidal rhythm",
                "Light study",
                "In the forest",
                "Rondo",
              ]
          ).map((s, i) => (
            <div
              key={i}
              className="rm-row"
              style={{
                height: n ? "9.4cqw" : i > 2 ? "0cqw" : "16cqw",
                opacity: i > 2 && !n ? 0 : 1,
                transition: "height " + ease + ",opacity " + ease,
              }}
            >
              <div style={{ height: "82%", aspectRatio: ".8" }}>
                {printArt(i)}
              </div>
              <b style={{ marginRight: "auto" }}>{s}</b>
              <span>0{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
