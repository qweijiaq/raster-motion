"use client";
import React, { useEffect, useRef, useState } from "react";
import { useAnimatedNumber } from "../AnimatedValue";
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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 480) / speedScale;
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
    "--flow": "cubic-bezier(.22,1,.36,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const amounts = [58, 29, 13],
    names = cn ? ["图片", "音频", "附件"] : ["Images", "Audio", "Files"],
    colors = [ink, accent, alt ? "#888" : "#858585"];
  const amountShown = Math.round(useAnimatedNumber(amounts[n], ms));
  const countShown = Math.round(useAnimatedNumber([243, 69, 17][n], ms));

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
        data-study="media-split"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("本地存储", "Storage")}</b>
            <span>100 GB</span>
          </div>
          <div className="rm-row">
            <div
              style={{ width: "39cqw", height: "39cqw", position: "relative" }}
            >
              <svg viewBox="0 0 100 100" width="100%">
                {amounts.map((v, i) => (
                  <circle
                    key={i}
                    cx="50"
                    cy="50"
                    r="39"
                    fill="none"
                    stroke={colors[i]}
                    strokeWidth={n === i ? 18 : 9}
                    pathLength="100"
                    strokeDasharray={v - 1 + " 100"}
                    transform={"rotate(" + [-90, 118.8, 223.2][i] + " 50 50)"}
                    style={{ transition: "stroke-width " + ease }}
                  />
                ))}
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "grid",
                  placeContent: "center",
                  textAlign: "center",
                }}
              >
                <b className="rm-h">
                  {amountShown}
                </b>
                GB
              </div>
            </div>
            <div style={{ width: "42%" }}>
              {names.map((s, i) => (
                <button
                  key={s}
                  className="rm-row"
                  style={{
                    width: "100%",
                    height: "10cqw",
                    fontWeight: n === i ? 650 : 400,
                  }}
                  aria-pressed={n === i}
                  onClick={() => N(i)}
                >
                  {s}
                  <span>{amounts[i]}%</span>
                </button>
              ))}
            </div>
          </div>
          <div key={n} className="rm-reveal" style={{ marginTop: "4cqw" }}>
            {["Alps.tif", "Echo.wav", "Index.pdf"][n]}　+ {countShown}
          </div>
        </div>
      </div>
    </div>
  );
}
