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
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const [p, P] = useState(0);
  useEffect(() => {
    if (n !== 1) return;
    const id = setInterval(() => P((v) => Math.min(100, v + 5)), 120);
    return () => clearInterval(id);
  }, [n]);
  useEffect(() => {
    if (p === 100 && n === 1) N(3);
  }, [n, p]);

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
        data-study="summary-cancel"
        data-folio="meter board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <svg
            viewBox="0 0 36 30"
            aria-hidden
            style={{ width: "19cqw", height: "16cqw", marginBottom: "3cqw" }}
          >
            {[0, 1, 2].map((j) => (
              <g
                key={j}
                style={{
                  transformOrigin: "18px 25px",
                  transform: "rotate(" + (j - 1) * (n ? 13 : 21) + "deg)",
                  transition: "transform var(--dur)",
                }}
              >
                <rect
                  x="10"
                  y="2"
                  width="17"
                  height="23"
                  fill={j === 2 ? ink : bg}
                  stroke={ink}
                  strokeWidth=".6"
                />
                <path
                  d="M13 7H24M13 10H24M13 13H21"
                  stroke={j === 2 ? bg : ink}
                />
              </g>
            ))}
          </svg>
          <div className="rf-bar">
            <b>{t("摘要演示", "Summary demo")}</b>
            <span>{n === 2 ? t("已取消", "Canceled") : p + "%"}</span>
          </div>
          <div style={{ height: "3cqw", background: "var(--soft)" }}>
            <div
              style={{
                height: "100%",
                background: accent,
                width: p + "%",
                transition: "width " + ms / 3 + "ms",
              }}
            />
          </div>
          <div style={{ height: "16cqw", paddingTop: "3cqw" }}>
            {n === 3 && (
              <span className="rm-reveal">
                {t(
                  "摘要样例　简洁让重点更清楚。",
                  "Sample summary　Simplicity aids focus.",
                )}
              </span>
            )}
          </div>
          <button
            className="rf-action"
            onClick={() => {
              P(0);
              N(n === 1 ? 2 : n === 3 ? 0 : 1);
            }}
          >
            {
              [
                t("开始", "Start"),
                t("取消", "Cancel"),
                t("重试", "Retry"),
                t("重置", "Reset"),
              ][n]
            }
          </button>
        </div>
      </div>
    </div>
  );
}
