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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 380) / speedScale;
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
  const labels = cn
    ? ["通勤时间减少", "专注时间更长", "协作成本上升", "新人缺少指导"]
    : ["Less commuting", "Longer focus", "Slower handoffs", "Less mentoring"];
  const side = (i: number) => (i < 2 ? 0 : 1) ^ ((n >> i) & 1);
  const right = labels.filter((_, i) => side(i)).length;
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
        data-study="evidence-sides"
        data-folio="leaf type wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <b style={{ fontSize: "5.5cqw" }}>{t("远程办公", "Remote work")}</b>
          <div style={{ ...row, margin: "4cqw 0 2cqw", fontWeight: 600 }}>
            <span>
              {t("支持", "For")}　{4 - right}
            </span>
            <span style={{ width: "39cqw" }}>
              {t("反例", "Against")}　{right}
            </span>
          </div>
          <div style={{ position: "relative", height: "34cqw" }}>
            {labels.map((label, i) => {
              const r = side(i),
                k = labels.slice(0, i).filter((_, j) => side(j) === r).length;
              return (
                <button
                  key={i}
                  onClick={() => N((old) => old ^ (1 << i))}
                  aria-label={
                    label +
                    " " +
                    (r
                      ? t("移到支持", "Move to for")
                      : t("移到反例", "Move to against"))
                  }
                  style={{
                    ...row,
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "39cqw",
                    height: "8.5cqw",
                    fontSize: "3.35cqw",
                    transform: `translate(${r * 45}cqw,${k * 8.5}cqw)`,
                    transition: "transform " + curve,
                  }}
                >
                  {label}
                  <span
                    style={{
                      color: accent,
                      transform: r ? "rotate(180deg)" : "none",
                      transition: "transform " + curve,
                    }}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
