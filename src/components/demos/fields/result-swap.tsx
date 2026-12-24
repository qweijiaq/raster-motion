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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 240) / speedScale;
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
    return <PrintPlate index={i + 0} mono={alt} />;
  }
  const [shown, S] = useState(0),
    terms = cn ? ["山", "海", "城"] : ["Hill", "Sea", "City"];
  useEffect(() => {
    const id = setTimeout(() => S(n), n === 1 ? 1300 : 320);
    return () => clearTimeout(id);
  }, [n]);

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
        data-study="result-swap"
        data-folio="stock wax desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            {terms.map((s, i) => (
              <button
                key={i}
                aria-pressed={n === i}
                onClick={() => N(i)}
                style={{
                  width: "28%",
                  textAlign: "center",
                  height: "8cqw",
                  background: n === i ? ink : "var(--soft)",
                  color: n === i ? bg : ink,
                  borderRadius: "1cqw",
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <div
            className="rm-row rm-reveal"
            key={shown}
            aria-busy={n !== shown}
            style={{ opacity: n === shown ? 1 : 0.65 }}
          >
            <div style={{ width: "31cqw", height: "38cqw" }}>
              {printArt([3, 1, 2][shown])}
            </div>
            <div style={{ width: "49%" }}>
              <b className="rm-h">
                {
                  (cn
                    ? ["山中来信", "海上日出", "城南旧事"]
                    : ["Hill mail", "Sea light", "Old town"])[shown]
                }
              </b>
              <div style={{ marginTop: "3cqw" }}>
                {n === shown
                  ? t("找到 1 篇", "One match")
                  : t("搜索中…", "Searching…")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
