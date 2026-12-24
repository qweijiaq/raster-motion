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
  const [deep, D] = useState(false);
  const row = (title: string, open: boolean, action: () => void) => (
    <button
      onClick={action}
      aria-expanded={open}
      className="rm-row"
      style={{ height: "10cqw", fontWeight: 600 }}
    >
      <span
        style={{
          transform: open ? "rotate(90deg)" : "none",
          transition: "transform var(--dur) var(--flow)",
        }}
      >
        ›
      </span>
      <svg width="5cqw" viewBox="0 0 24 20" fill={open ? accent : ink}>
        <path d="M0 2Q0 0 2 0H9L12 3H22Q24 3 24 5V18H0Z" />
      </svg>
      {title}
    </button>
  );
  const nest = (show: boolean, body: React.ReactNode) => (
    <div
      inert={!show}
      style={{
        display: "grid",
        gridTemplateRows: show ? "1fr" : "0fr",
        transition:
          "grid-template-rows var(--dur) var(--flow),opacity var(--dur)",
        opacity: show ? 1 : 0,
      }}
    >
      <div style={{ overflow: "hidden", paddingLeft: "7cqw" }}>{body}</div>
    </div>
  );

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
        data-study="branch-index"
        data-folio="desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          aria-hidden
          style={{
            position: "absolute",
            right: "4%",
            bottom: "6%",
            width: "40%",
            transform: n ? "translateX(33%) scale(.65)" : "rotate(-9deg)",
            transition: "transform var(--dur) var(--flow),opacity var(--dur)",
            opacity: n ? 0.22 : 1,
            pointerEvents: "none",
          }}
        >
          <svg
            viewBox="0 0 120 106"
            style={{
              width: "100%",
              overflow: "visible",
              filter: "drop-shadow(0 5px 4px #1b100919)",
            }}
          >
            <path
              fill={alt ? "#888" : "#b6400d"}
              d="M3 88V15Q3 10 8 10H43L55 20H112Q117 20 117 25V88Z"
            />
            {[0, 1, 2].map((i) => (
              <g
                key={i}
                style={{
                  transformOrigin: "60px 82px",
                  transform:
                    "rotate(" +
                    (n ? 16 : 6) * (i - 1) +
                    "deg) translateY(" +
                    (n ? -9 : 0) +
                    "px)",
                  transition: "transform var(--dur) var(--flow)",
                }}
              >
                <rect
                  x="14"
                  y={14 + i * 5}
                  width="94"
                  height="64"
                  rx="2"
                  fill={["#bbbcb8", "#deded8", "#fff"][i]}
                />
                <path
                  d="M22 33H54M22 38H81"
                  stroke="#292929"
                  strokeWidth="1.4"
                />
              </g>
            ))}
            <path
              fill={alt ? "#444" : "#fc6025"}
              d="M0 48Q0 43 5 43H115Q120 43 120 48L116 92Q116 97 111 97H9Q4 97 4 92Z"
            />
            <text x="12" y="86" fontSize="23" fill="#fff" fontWeight="600">
              01
            </text>
          </svg>
        </div>
        <div
          style={{
            width: "76%",
            height: "60cqw",
            fontSize: "4cqw",
            position: "relative",
          }}
        >
          <div className="rm-row rm-k" style={{ marginBottom: "3cqw" }}>
            {t("文档目录", "Field archive")}
            <span>2026</span>
          </div>
          {row(t("城市研究", "City studies"), !!n, () => N(1 - n))}
          {nest(
            !!n,
            <>
              {row(t("公共空间", "Public spaces"), deep, () => D(!deep))}
              {nest(
                deep,
                <div style={{ lineHeight: "7cqw" }}>
                  {t("01　站前广场", "01　Station plaza")}
                  <br />
                  {t("02　街角长椅", "02　Corner benches")}
                </div>,
              )}
              <div style={{ lineHeight: "8cqw" }}>
                {t("交通与步行", "Transit & walking")}
              </div>
            </>,
          )}
          <div style={{ paddingTop: "2cqw", opacity: 0.75 }}>
            {t("附录　地图与索引", "Appendix　Maps")}
          </div>
        </div>
      </div>
    </div>
  );
}
