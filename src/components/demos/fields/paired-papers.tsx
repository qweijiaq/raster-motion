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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 220) / speedScale;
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
    "--flow": "cubic-bezier(.18,.66,.22,1)",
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
        data-study="paired-papers"
        data-folio="leaf files"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rm-row">
            {[t("样本 A", "Study A"), t("样本 B", "Study B")].map((s, i) => (
              <button
                aria-disabled={n === 4}
                key={s}
                aria-pressed={!!(n & (1 << i)) || n === 4}
                onClick={() => {
                  if (n !== 4) N(n ^ (1 << i));
                }}
                style={{
                  width: "48%",
                  padding: "3cqw",
                  height: "36cqw",
                  background: n === 4 || n & (1 << i) ? ink : "var(--rm-panel)",
                  color: n === 4 || n & (1 << i) ? bg : ink,
                  transition: "background-color " + ease + ", color " + ease,
                  opacity: 1,
                  borderRadius: "1cqw",
                }}
              >
                <b>{s}</b>
                <div className="rm-h" style={{ marginTop: "3cqw" }}>
                  {n === 4 ? [42, 31][i] + "%" : n & (1 << i) ? "✓" : "+"}
                </div>
              </button>
            ))}
          </div>
          <div className="rm-row" style={{ marginTop: "5cqw" }}>
            <span>
              {n === 4
                ? t("样例数据", "Sample data")
                : n === 3
                  ? t("已选两篇", "2 selected")
                  : t("需选两篇", "Pick both")}
            </span>
            <button
              disabled={n < 3}
              className="rf-action"
              onClick={() => N(n === 3 ? 4 : 3)}
            >
              {n === 4 ? t("返回", "Back") : t("对比", "Compare")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
