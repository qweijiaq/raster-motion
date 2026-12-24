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
  useEffect(() => {
    if (n === 1) {
      const id = setTimeout(() => N(2), 1050);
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
        data-study="note-compose"
        data-folio="board  exhibit"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-print" aria-hidden>
            <PrintPlate index={5} mono={alt} />
          </div>
          <div className="rm-body" style={{ fontSize: "4.8cqw" }}>
            {t("人们用脚步丈量城市。", "We measure the city with our feet.")}
          </div>
          <div
            style={{
              height: "21cqw",
              marginBlock: "4cqw",
              padding: "3cqw",
              background: "var(--soft)",
            }}
            aria-live="polite"
          >
            <div className="rm-reveal" key={n}>
              {
                [
                  t("页边批注", "Margin note"),
                  t("正在整理示例…", "Preparing…"),
                  t(
                    "步行时间比直线距离更接近日常经验。",
                    "Walking time is often more useful than distance.",
                  ),
                ][n]
              }
            </div>
          </div>
          <button className="rf-action" onClick={() => N(n ? 0 : 1)}>
            {n ? t("清除", "Clear") : t("模拟生成", "Simulate")}
          </button>
        </div>
      </div>
    </div>
  );
}
