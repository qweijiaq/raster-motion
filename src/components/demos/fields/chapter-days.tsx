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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 420) / speedScale;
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
  const [minutes, M] = useState(30);
  const slots = minutes / 10,
    days = Math.ceil(6 / slots);
  const names = cn
    ? ["序言", "街道", "广场", "车站", "码头", "尾声"]
    : ["Intro", "Streets", "Plazas", "Station", "Docks", "Finale"];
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
        data-study="chapter-days"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={row}>
            <b style={{ fontSize: "5cqw" }}>{t("每日阅读", "Minutes / day")}</b>
            <div style={{ ...row, gap: "3cqw" }}>
              {[20, 30, 40].map((m) => (
                <button
                  key={m}
                  aria-pressed={m === minutes}
                  style={{ ...control, color: m === minutes ? accent : ink }}
                  onClick={() => M(m)}
                >
                  {m}
                  {cn ? " 分" : ""}
                </button>
              ))}
            </div>
          </div>
          <div
            style={{ height: "44cqw", marginTop: "5cqw", position: "relative" }}
          >
            {[0, 1, 2].map((day) => (
              <b
                key={day}
                style={{
                  position: "absolute",
                  top: day * 15 + "cqw",
                  lineHeight: "10cqw",
                  opacity: day < days ? 1 : 0,
                  transition: "opacity " + curve,
                }}
              >
                {cn ? "第 " + (day + 1) + " 天" : "Day " + (day + 1)}
              </b>
            ))}
            {names.map((name, i) => {
              const done = !!((n ^ 1) & (1 << i));
              return (
                <button
                  key={i}
                  aria-pressed={done}
                  aria-label={
                    name +
                    " " +
                    t("第", "Day ") +
                    (1 + Math.floor(i / slots)) +
                    t("天", "")
                  }
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "16cqw",
                    transform: `translate(${(i % slots) * 17}cqw,${Math.floor(i / slots) * 15}cqw)`,
                    background: done ? ink : "var(--rm-panel)",
                    color: done ? bg : ink,
                    width: "15.6cqw",
                    height: "10cqw",
                    fontSize: "3.1cqw",
                    textAlign: "center",
                    transition:
                      "transform " +
                      curve +
                      ", background-color " +
                      curve +
                      ", color " +
                      curve,
                  }}
                  onClick={() => N((o) => o ^ (1 << i))}
                >
                  {done ? "✓ " : ""}
                  {name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
