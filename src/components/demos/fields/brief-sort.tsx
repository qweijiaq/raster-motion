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
  const [decisions, decide] = useState<number[]>([]);
  const choices = cn ? ["采用", "观察", "放弃"] : ["Keep", "Watch", "Pass"];
  const list = cn
    ? ["离线地图", "字体识别", "票根归档", "通勤提醒"]
    : ["Offline maps", "Font finder", "Ticket archive", "Travel alerts"];
  const k = decisions.length;
  function act(i: number) {
    if ((i === 3 && !k) || (i < 3 && k === 4)) return;
    decide(i === 3 ? decisions.slice(0, -1) : [...decisions, i]);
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
        data-study="brief-sort"
        data-folio="type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div
            onKeyDown={(e) => {
              if (e.altKey || e.metaKey || e.ctrlKey || e.repeat) return;
              if (["1", "2", "3", "Backspace"].includes(e.key)) {
                e.preventDefault();
                act(e.key === "Backspace" ? 3 : Number(e.key) - 1);
              }
            }}
          >
            <div style={row}>
              <b>{k} / 4</b>
              <button
                style={{ ...control, padding: "0 2cqw" }}
                disabled={!k}
                onClick={() => act(3)}
              >
                ↶ {t("撤销", "Undo")}
              </button>
            </div>
            <div
              aria-live="polite"
              style={{
                position: "relative",
                height: "33cqw",
                overflow: "hidden",
              }}
            >
              {[...list, t("已分完", "All sorted")].map((s, i) => {
                const past = i < k,
                  dx = past ? (decisions[i] - 1) * 31 : 0;
                return (
                  <div
                    key={i}
                    aria-hidden={i !== k}
                    style={{
                      position: "absolute",
                      left: 0,
                      width: "100%",
                      top: "9cqw",
                      textAlign: "center",
                      fontSize: "8cqw",
                      letterSpacing: "-.04em",
                      fontWeight: 600,
                      transform: `translate(${dx}cqw,${past ? 21 : i === k ? 0 : -14}cqw) scale(${past ? 0.42 : 1})`,
                      opacity: i === k ? 1 : 0,
                      transition: "opacity " + curve + ",transform " + curve,
                    }}
                  >
                    {s}
                  </div>
                );
              })}
            </div>
            <div style={row}>
              {choices.map((v, i) => (
                <button
                  key={v}
                  aria-disabled={k === 4}
                  onClick={() => act(i)}
                  style={{
                    textAlign: "center",
                    width: "24cqw",
                    padding: "1cqw",
                    cursor: k === 4 ? "default" : "pointer",
                    opacity: k === 4 ? 0.5 : 1,
                  }}
                >
                  <b style={{ color: ink, fontSize: "4cqw" }}>
                    {i + 1}　{v}
                  </b>
                  <div style={{ color: accent }}>
                    {decisions.filter((d) => d === i).length}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
