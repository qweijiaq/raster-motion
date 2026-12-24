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
    "--flow": "cubic-bezier(.26,.08,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const quote = t(
    "城市的声音比地图更早唤起记忆。",
    "A sound recalls a city before a map does.",
  );
  const source = t("05.18 · 街头笔记", "05.18 · Street notes");
  async function copy() {
    try {
      if (!box.current?.closest("[inert]"))
        await navigator.clipboard.writeText(quote + " — " + source);
      N(2);
    } catch {
      N(3);
    }
  }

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
        data-study="thought-card"
        data-folio="type leaf type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div
            style={{
              padding: n ? "5cqw" : "1cqw",
              background: n ? bg : "var(--soft)",
              boxShadow: n ? "0 1cqw 5cqw #0005" : "none",
              transition:
                "padding " +
                ease +
                ", background-color " +
                ease +
                ", box-shadow " +
                ease,
              userSelect: "text",
            }}
          >
            <div className="rm-body" style={{ fontSize: "5cqw" }}>
              {quote}
            </div>
            <div style={{ marginTop: "3cqw" }}>{source}</div>
          </div>
          <div className="rm-row" style={{ marginTop: "4cqw" }}>
            <button className="rf-action" onClick={() => N(n ? 0 : 1)}>
              {n ? t("返回", "Return") : t("预览卡片", "Preview")}
            </button>
            {n > 0 && (
              <button onClick={copy}>
                {n === 3
                  ? t("请手动复制", "Select text")
                  : n === 2
                    ? "✓"
                    : t("复制文字", "Copy text")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
