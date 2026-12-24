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
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";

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
        data-study="week-recap"
        data-folio="leaf type wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" style={{ height: "55cqw" }}>
          <div
            className="rm-k"
            style={{
              height: n ? "6cqw" : "32cqw",
              transition: "height var(--dur) var(--flow)",
              overflow: "hidden",
              background:
                "linear-gradient(#0006,transparent),var(--land) center/cover",
              color: "white",
              padding: "1cqw 2cqw",
            }}
          >
            W 26
          </div>
          <button
            className="rm-row"
            aria-expanded={!!n}
            style={{
              height: "17cqw",
              width: "100%",
              fontSize: "5cqw",
              fontWeight: 600,
            }}
            onClick={() => N(1 - n)}
          >
            {t("本周最常读的是建筑", "A week of architecture")}
            <span>{n ? "−" : "+"}</span>
          </button>
          <div
            aria-hidden={!n}
            style={{
              height: n ? "34cqw" : 0,
              overflow: "hidden",
              transition: "height " + ease,
            }}
          >
            {(cn
              ? ["城市边界", "桥与道路", "建筑的表情"]
              : ["City limits", "The bridge", "Facades"]
            ).map((s, i) => (
              <div
                key={i}
                className="rm-row"
                style={{
                  height: "10cqw",
                  transform: n ? "none" : "translateY(-2cqw)",
                  transition: "transform " + ease + " " + ms * i * 0.12 + "ms",
                }}
              >
                {s}
                <span>{[26, 18, 13][i]} min</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
