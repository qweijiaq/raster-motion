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
    "--flow": "cubic-bezier(.28,.08,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const curve = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };
  const control: React.CSSProperties = {
    fontWeight: 550,
    minHeight: "8cqw",
    color: accent,
  };
  const [order, O] = useState([0, 1, 2]);
  const titles = cn ? ["河流", "街道", "广场"] : ["River", "Street", "Plaza"];
  const sub = cn
    ? ["渡口　桥梁", "巷口　店铺", "喷泉　钟楼"]
    : ["Ferry　Bridge", "Corner　Shop", "Fountain　Clock"];
  function move(i: number, d: number) {
    const a = order.indexOf(i),
      b = a + d;
    if (b < 0 || b > 2) return;
    const next = order.slice();
    next[a] = next[b];
    next[b] = i;
    O(next);
    N(n + 1);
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
        data-study="topic-shift"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={{ position: "relative", height: "57cqw" }}>
            {titles.map((title, i) => {
              const k = order.indexOf(i);
              return (
                <div
                  key={title}
                  style={{
                    ...row,
                    position: "absolute",
                    width: "100%",
                    top: 0,
                    height: "17cqw",
                    transform: "translateY(" + k * 20 + "cqw)",
                    transition: "transform " + curve,
                  }}
                >
                  <span
                    style={{
                      fontSize: "7cqw",
                      letterSpacing: "-.05em",
                      fontWeight: 500,
                    }}
                  >
                    0{k + 1}
                  </span>
                  <div style={{ width: "38cqw" }}>
                    <b style={{ fontSize: "4.5cqw" }}>{title}</b>
                    <div style={{ opacity: 0.75 }}>{sub[i]}</div>
                  </div>
                  {[-1, 1].map((d) => (
                    <button
                      key={d}
                      aria-label={
                        title + (d < 0 ? t("上移", " up") : t("下移", " down"))
                      }
                      aria-disabled={k + d < 0 || k + d > 2}
                      style={{
                        fontSize: "5cqw",
                        textAlign: "center",
                        width: "10cqw",
                        cursor: k + d < 0 || k + d > 2 ? "default" : "pointer",
                        color:
                          k + d < 0 || k + d > 2
                            ? "color-mix(in srgb,currentColor 28%, transparent)"
                            : ink,
                      }}
                      onClick={() => move(i, d)}
                    >
                      {d < 0 ? "↑" : "↓"}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
