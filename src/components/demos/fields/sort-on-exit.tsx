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
  const [mask, M] = useState(0);
  const order = arr(3).sort(
    (a, b) => Number(!!(mask & (1 << b))) - Number(!!(mask & (1 << a))),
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
        data-study="sort-on-exit"
        data-folio=" wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" style={{ height: "51cqw" }}>
          <div className="rf-bar">
            <b>{t("我的书单", "Reading list")}</b>
            <button onClick={() => M(n)}>{t("立即排序", "Sort now")}</button>
          </div>
          <div style={{ position: "relative" }}>
            {(cn
              ? ["苔藓与石头", "天文笔记", "冬至"]
              : ["Moss & stone", "Sky atlas", "Solstice"]
            ).map((s, i) => (
              <button
                key={i}
                className="rm-row"
                aria-pressed={!!(n & (1 << i))}
                style={{
                  width: "100%",
                  position: "absolute",
                  height: "13cqw",
                  transform: "translateY(" + order.indexOf(i) * 100 + "%)",
                  transition: "transform " + ease,
                }}
                onClick={() => N(n ^ (1 << i))}
                onPointerLeave={() => M(n)}
                onBlur={() => M(n)}
              >
                {s}
                <svg width="4cqw" viewBox="0 0 18 22">
                  <path
                    d="M3 2H15V20L9 15L3 20Z"
                    stroke={accent}
                    strokeWidth="2"
                    fill={n & (1 << i) ? accent : "none"}
                  />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
