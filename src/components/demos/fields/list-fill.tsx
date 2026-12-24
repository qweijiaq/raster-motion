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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 300) / speedScale;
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
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");
  const [loading, L] = useState(false);
  useEffect(() => {
    if (loading) {
      const id = setTimeout(() => {
        N(n === 3 ? 1 : n + 1);
        L(false);
      }, 720);
      return () => clearTimeout(id);
    }
  }, [loading, n]);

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
        data-study="list-fill"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("索引", "Index")}</b>
            <button
              disabled={loading}
              className="rf-action"
              onClick={() => L(true)}
            >
              {loading
                ? "…"
                : n === 3
                  ? t("重播", "Replay")
                  : t("补齐一行", "Load one")}
            </button>
          </div>
          {arr(4).map((i) => (
            <div key={i} style={{ height: "11cqw" }}>
              {i <= n ? (
                <div className="rm-row rm-reveal">
                  <strong>
                    {
                      (cn
                        ? ["设计课", "几何", "插画", "建筑"]
                        : [
                            "Design",
                            "Geometry",
                            "Illustration",
                            "Architecture",
                          ])[i]
                    }
                  </strong>
                  {pad(i + 1)}
                </div>
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "5cqw",
                    background: "var(--soft)",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
