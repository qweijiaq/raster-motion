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
  const links = cn
    ? [
        ["《漫步》", "车站以南，石板路通到湖边。"],
        ["《夜行》", "最后一班车在深夜抵达车站。"],
        ["《别处》", "我在车站收到一张明信片。"],
      ]
    : [
        ["Walking", "Stone steps lead from the station."],
        ["Night train", "We reached the station at midnight."],
        ["Elsewhere", "A postcard arrived at the station."],
      ];
  const [over, H] = useState(-1);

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
        data-study="backlink-peek"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" onPointerLeave={() => H(-1)}>
          <div className="rf-bar">
            {t("提到「车站」", "Mentions of station")}
            <span>03</span>
          </div>
          {links.map(([s, quote], i) => {
            const open = over === i || (over < 0 && n === i + 1);
            return (
              <div key={i} onPointerEnter={() => H(i)}>
                <button
                  aria-expanded={open}
                  className="rm-row"
                  onFocus={() => H(i)}
                  onBlur={() => H(-1)}
                  onClick={() => {
                    H(-1);
                    N(n === i + 1 ? 0 : i + 1);
                  }}
                  style={{ width: "100%", height: "10cqw", fontWeight: 600 }}
                >
                  {s}
                  <span>{open ? "−" : "+"}</span>
                </button>
                <div
                  aria-hidden={!open}
                  style={{
                    height: open ? "12cqw" : 0,
                    opacity: open ? 1 : 0,
                    overflow: "hidden",
                    transition: "height " + ease + ", opacity " + ease,
                  }}
                >
                  {quote}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
