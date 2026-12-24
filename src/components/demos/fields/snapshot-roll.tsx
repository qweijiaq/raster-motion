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
    ? ["预览变更", "读取快照", "保留本地", "正在合并", "已合并"]
    : ["Preview", "Reading", "Keep local", "Merging", "Merged"];

  const busy = n > 0 && n < 4;
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => N(n + 1), 600);
    return () => clearTimeout(id);
  }, [busy, n]);
  const title = n === 4 ? "14:26" : "14:05";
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
        data-study="snapshot-roll"
        data-folio="meter night"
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
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "3fr 1fr",
              gap: "1cqw",
            }}
          >
            {[6, 2].map((count, i) => (
              <div key={i}>
                <b className="rm-h">{count}</b>{" "}
                {i ? t("冲突", "Conflicts") : t("新增", "New")}
                <div
                  style={{
                    marginTop: "2cqw",
                    height: "5cqw",
                    background: "var(--soft)",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      background: i ? accent : ink,
                      transformOrigin: "left",
                      transform: "scaleX(" + (n > i + 1 ? 1 : 0) + ")",
                      transition: "transform " + ease,
                    }}
                  />
                </div>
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
