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
  const [run, R] = useState(0);
  useEffect(() => {
    if (run === 1 || run === 2) {
      const id = setTimeout(() => {
        if (run === 1) N(1 - n);
        R(run === 1 ? 0 : 3);
      }, 950);
      return () => clearTimeout(id);
    }
  }, [run, n]);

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
        data-study="report-refresh"
        data-folio="meter night wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>V. 0{n + 1}</b>
            <span role="status">
              {run === 3
                ? t("失败，保留旧稿", "Failed, kept draft")
                : run
                  ? t("模拟生成中", "Working…")
                  : t("报告样例", "Sample report")}
            </span>
          </div>
          <div
            key={n}
            className="rm-body rm-reveal"
            style={{ height: "27cqw" }}
          >
            {n
              ? t(
                  "步行距离缩短，通勤时间未必减少。",
                  "Shorter walks do not always reduce commute times.",
                )
              : t("本周步行距离减少了。", "Walking distances fell this week.")}
          </div>
          <div className="rm-row">
            {[t("更新样例", "Refresh"), t("模拟失败", "Fail")].map((s, i) => (
              <button
                className={i ? "" : "rf-action"}
                key={i}
                disabled={run === 1 || run === 2}
                onClick={() => R(i + 1)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
