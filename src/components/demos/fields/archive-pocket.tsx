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
        data-study="archive-pocket"
        data-folio="night"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          className="rf-page"
          style={{ height: "54cqw", position: "relative" }}
        >
          {[t("进行中", "Active"), t("已归档", "Archived")].map((s, i) => (
            <div key={s} style={{ height: "27cqw" }}>
              {s}　{n === i ? 1 : 0}
            </div>
          ))}
          <div
            className="rm-row"
            style={{
              position: "absolute",
              top: "7cqw",
              width: "100%",
              height: "16cqw",
              background: ink,
              color: bg,
              padding: "3cqw",
              transition: "transform " + ease,
              transform: "translateY(" + 27 * n + "cqw)",
            }}
          >
            <b>{t("街头采样", "Street sounds")}</b>
            <button onClick={() => N(1 - n)}>
              {n ? t("↑ 重新开启", "↑ Reopen") : t("↓ 归档", "↓ Archive")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
