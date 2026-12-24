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
  const rows = cn
    ? [
        "城市的早晨",
        "面包店先开了门。",
        "街角传来第一声车铃。",
        "树荫还只有一步宽。",
      ]
    : [
        "Morning",
        "The baker opens up.",
        "A bicycle bell rings.",
        "Shadows are still short.",
      ];
  const [loaded, L] = useState(4);
  useEffect(() => {
    if (loaded === 4) return;
    const id = setTimeout(() => L(loaded + 1), 300);
    return () => clearTimeout(id);
  }, [loaded]);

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
        data-study="article-skeleton"
        data-folio="quiet leaf sky type wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          {rows.map((s, i) => (
            <div key={i} style={{ height: i ? "9cqw" : "14cqw" }}>
              {loaded > i ? (
                <div className={"rm-reveal " + (i ? "rm-body" : "rm-h")}>
                  {s}
                </div>
              ) : (
                <div
                  style={{
                    width: i ? "94%" : "58%",
                    background: "var(--soft)",
                    height: i ? "4cqw" : "7cqw",
                  }}
                />
              )}
            </div>
          ))}
          <button
            className="rf-action"
            onClick={() => {
              L(0);
              N(n + 1);
            }}
          >
            ↻ {t("模拟加载", "Simulate loading")}
          </button>
        </div>
      </div>
    </div>
  );
}
