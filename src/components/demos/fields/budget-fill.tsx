"use client";
import React, { useEffect, useRef, useState } from "react";
import { useAnimatedNumber } from "../AnimatedValue";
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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 360) / speedScale;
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
    "--flow": "cubic-bezier(.32,.72,0,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const limits = [100, 80, 150],
    used = 74;
  const remainingShown = Math.round(useAnimatedNumber(limits[n] - used, ms));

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
        data-study="budget-fill"
        data-folio="night wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            {t("本月剩余", "Available")}
            <span>{t("已用", "Used")} ¥74</span>
          </div>
          <div
            aria-live="polite"
            className="rf-title"
            style={{
              color: used / limits[n] > 0.9 ? accent : ink,
              transition: "color " + ms + "ms cubic-bezier(.22,1,.36,1)",
            }}
          >
            ¥{remainingShown}.00
          </div>
          <div style={{ display: "flex", gap: ".48cqw", marginBlock: "5cqw" }}>
            {arr(32).map((i) => (
              <div
                key={i}
                style={{
                  height: "12cqw",
                  flex: 1,
                  background:
                    i < Math.round((32 * used) / limits[n])
                      ? accent
                      : "var(--soft)",
                  transition:
                    "background " + ms * 0.4 + "ms " + i * ms * 0.018 + "ms",
                }}
              />
            ))}
          </div>
          <div className="rm-row">
            {t("预算", "Limit")}
            {limits.map((v, i) => (
              <button
                key={v}
                onClick={() => N(i)}
                className={n === i ? "rf-action" : ""}
                aria-pressed={n === i}
              >
                ¥{v}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
