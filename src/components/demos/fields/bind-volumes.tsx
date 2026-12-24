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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 520) / speedScale;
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
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const labels = cn
    ? ["等待合订", "读取上卷", "读取下卷", "正在合订", "已完成"]
    : ["Ready", "Reading vol. I", "Reading vol. II", "Binding", "Complete"];

  const busy = n > 0 && n < 4;
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => N(n + 1), 600);
    return () => clearTimeout(id);
  }, [busy, n]);
  const title = "I + II";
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
        data-study="bind-volumes"
        data-folio="leaf files"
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

          <div
            style={{
              display: "flex",
              height: "24cqw",
              justifyContent: "center",
            }}
          >
            {arr(2).map((i) => (
              <div
                key={i}
                style={{
                  height: "22cqw",
                  width: "16cqw",
                  background: i ? ink : accent,
                  color: bg,
                  padding: 0,
                  transform:
                    "translateX(" +
                    (i ? 1 : -1) * (n >= 3 ? 0 : 6) +
                    "cqw) translateY(" +
                    (n === i + 1 ? -3 : 0) +
                    "cqw)",
                  transition: "transform " + ease,
                }}
              >
                <PrintPlate mono={alt} index={i + 7} />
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
