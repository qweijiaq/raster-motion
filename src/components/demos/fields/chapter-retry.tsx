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
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");
  useEffect(() => {
    if (n > 0 && n < 4) {
      const id = setTimeout(() => N(n + 1), 430);
      return () => clearTimeout(id);
    }
  }, [n]);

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
        data-study="chapter-retry"
        data-folio="night wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("导入示例", "Import demo")}</b>
            <span>{n === 0 ? 2 : n + 1} / 5</span>
          </div>
          <div className="rm-row" style={{ height: "24cqw" }}>
            {arr(5).map((i) => (
              <div
                key={i}
                style={{
                  width: "18%",
                  height: "100%",
                  position: "relative",
                  background: "var(--soft)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: accent,
                    transform: i < 2 || i <= n ? "none" : "translateY(100%)",
                    transition: "transform " + ease,
                  }}
                />
                <strong
                  style={{
                    position: "relative",
                    display: "block",
                    textAlign: "center",
                    paddingTop: "9cqw",
                    color: i < 2 || i <= n ? bg : ink,
                  }}
                >
                  {i === 2 && !n ? "!" : pad(i + 1)}
                </strong>
              </div>
            ))}
          </div>
          <div className="rm-row" style={{ marginTop: "4cqw" }}>
            <span>
              {n === 4
                ? t("已完成", "Complete")
                : n
                  ? t("导入中", "Importing")
                  : t("第 3 章中断", "Chapter 3 failed")}
            </span>
            <button
              className="rf-action"
              disabled={n > 0 && n < 4}
              onClick={() => N(n === 4 ? 0 : 1)}
            >
              {n === 4 ? t("重置", "Reset") : t("重试", "Retry")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
