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
  const claims = cn
    ? ["早上开门", "周一闭馆", "周末最忙"]
    : ["Opens in the morning", "Closed Mondays", "Busiest on weekends"];
  const sources = cn
    ? [
        "开放时间为 9:00 至 18:00。",
        "每逢周一例行维护，不接待访客。",
        "缺少分日客流记录。",
      ]
    : [
        "Open from 9 am until 6 pm.",
        "No visitors on maintenance Mondays.",
        "Daily attendance is unavailable.",
      ];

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
        data-study="sentence-pair"
        data-folio="leaf type wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          {claims.map((s, i) => (
            <button
              key={i}
              className="rm-row"
              style={{
                height: "11cqw",
                width: "100%",
                fontSize: "4cqw",
                fontWeight: n === i ? 600 : 400,
                opacity: n === i ? 1 : 0.72,
                transform: n === i ? "translateX(2cqw)" : "none",
                transition: "transform " + ease + ", opacity " + ease,
              }}
              onClick={() => N(i)}
              aria-pressed={i === n}
            >
              {s}
              <span>{i === 2 ? "?" : "↘"}</span>
            </button>
          ))}
          <div
            key={n}
            className="rm-reveal"
            style={{
              background: "var(--soft)",
              padding: "3cqw",
              minHeight: "20cqw",
            }}
          >
            <b>{n === 2 ? t("待核实", "Unverified") : t("原文", "Source")}</b>
            <div>{sources[n]}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
