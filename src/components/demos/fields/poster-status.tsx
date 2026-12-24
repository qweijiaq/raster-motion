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
    return <PrintPlate index={i + 7} mono={alt} />;
  }

  const ease = "var(--dur) var(--flow)";
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const labels = cn
    ? ["第1–3页", "生成长图", "保存样例", "准备链接", "模拟完成"]
    : ["Pages 1–3", "Rendering", "Saved sample", "Preparing link", "Simulated"];

  const busy = n > 0 && n < 4;
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => N(n + 1), 600);
    return () => clearTimeout(id);
  }, [busy, n]);
  const title = "01—03";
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
        data-study="poster-status"
        data-folio="stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b style={{ fontSize: "4.7cqw" }}>{title}</b>
            <span>{t("模拟", "Demo")}</span>
          </div>

          <div className="rm-row">
            {arr(3).map((i) => (
              <div
                key={i}
                style={{
                  width: "22cqw",
                  height: "18cqw",
                  transform: n ? "scale(.82)" : "none",
                  transition: "transform " + ease,
                }}
              >
                {printArt(i)}
              </div>
            ))}
          </div>
          <div className="rm-row" style={{ marginTop: "5cqw" }}>
            <span key={n} className="rm-reveal" role="status">
              {labels[n]}
            </span>
            <button
              disabled={busy}
              className="rf-action"
              onClick={() => {
                N(n === 4 ? 0 : 1);
              }}
            >
              {n === 4 ? t("重置", "Reset") : t("开始", "Start")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
