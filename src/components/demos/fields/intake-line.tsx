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

  const labels = cn
    ? ["等待入库", "已入库", "正在抓取", "正在整理", "可阅读"]
    : ["Ready", "Queued", "Fetching", "Organizing", "Readable"];

  const [retry, R] = useState(false),
    failed = n === 2 && !retry;
  const busy = n > 0 && n < 4 && !failed;
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => N(n + 1), 600);
    return () => clearTimeout(id);
  }, [busy, n]);
  const title = "field.example";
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
        data-study="intake-line"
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
            <b style={{ fontSize: "4.7cqw" }}>{title}</b>
            <span>{t("模拟", "Demo")}</span>
          </div>
          <div style={{ display: "flex", gap: "1cqw" }}>
            {labels.slice(1).map((label, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  transform: n === i + 1 ? "translateY(-1cqw)" : "none",
                  transition: "transform " + ease,
                }}
              >
                <div
                  style={{
                    height: "5cqw",
                    background:
                      failed && i === 1 ? accent : i < n ? ink : "var(--soft)",
                    transition: "background " + ease,
                  }}
                />
                <span
                  style={{
                    display: "block",
                    fontSize: "2.7cqw",
                    marginTop: "1cqw",
                  }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="rm-row" style={{ marginTop: "5cqw" }}>
            <span key={n} className="rm-reveal" role="status">
              {failed ? t("抓取失败", "Failed") : labels[n]}
            </span>
            <button
              disabled={busy}
              className="rf-action"
              onClick={() => {
                if (failed) {
                  R(true);
                  return;
                }
                if (n === 4) R(false);
                N(n === 4 ? 0 : 1);
              }}
            >
              {failed
                ? t("重试", "Retry")
                : n === 4
                  ? t("重置", "Reset")
                  : t("开始", "Start")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
