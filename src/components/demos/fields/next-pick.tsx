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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 300) / speedScale;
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
  function printArt(i: number) {
    return <PrintPlate index={i + 6} mono={alt} />;
  }
  const titles = cn
    ? ["风的路径", "河岸漫步", "冬日车站"]
    : ["Wind paths", "River walk", "Winter train"];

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
        data-study="next-pick"
        data-folio="stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("今日选读", "Today’s picks")}</b>
            <span>02</span>
          </div>
          <div className="rm-row">
            <div>
              <div key={n} className="rm-reveal">
                <div style={{ width: "35cqw", height: "25cqw" }}>
                  {printArt(n + 1)}
                </div>
                <b style={{ lineHeight: 2 }}>{titles[n]}</b>
              </div>
              <button
                className="rf-action"
                onClick={() => N((n + 1) % 3)}
                style={{ display: "block" }}
              >
                {t("换一篇", "Replace")} ↻
              </button>
            </div>
            <div style={{ alignSelf: "start" }}>
              <div style={{ width: "35cqw", height: "25cqw" }}>
                {printArt(0)}
              </div>
              <b style={{ lineHeight: 2 }}>{t("纸上的旋律", "Paper music")}</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
