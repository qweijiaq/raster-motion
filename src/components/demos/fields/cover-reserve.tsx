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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 320) / speedScale;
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
  useEffect(() => {
    if (n === 1 || n === 2) {
      const id = setTimeout(() => N(n === 1 ? 3 : 4), 700);
      return () => clearTimeout(id);
    }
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
        data-study="cover-reserve"
        data-folio="stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page rm-row">
          <div
            style={{
              height: "42cqw",
              width: "32cqw",
              boxShadow: "0 2cqw 5cqw #0002",
              background: "var(--soft)",
              display: "grid",
              placeItems: "center",
            }}
          >
            {n === 0 || n === 3 ? (
              <div
                className="rm-reveal"
                style={{ width: "100%", height: "100%" }}
              >
                <img
                  src="/plates/glacier.jpg"
                  draggable={false}
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: "saturate(.72)",
                  }}
                />
              </div>
            ) : n === 4 ? (
              <b>{t("海的颜色", "Sea tones")}</b>
            ) : (
              "…"
            )}
          </div>
          <div style={{ width: "46%" }}>
            <div className="rm-h">{t("海的颜色", "Sea tones")}</div>
            <div style={{ marginBlock: "3cqw" }}>
              {n === 4 ? t("封面不可用", "No image") : "2026"}
            </div>
            <button className="rf-action" onClick={() => N(1)}>
              {t("重新载入", "Reload")}
            </button>
            <br />
            <button onClick={() => N(2)}>{t("模拟失败", "Fail")}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
