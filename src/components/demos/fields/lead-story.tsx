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
        data-study="lead-story"
        data-folio="leaf stock"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <button
          className="rf-page"
          aria-expanded={!!n}
          onClick={() => N(1 - n)}
        >
          <div
            style={{
              height: n ? "12cqw" : "41cqw",
              overflow: "hidden",
              transition: "height " + ease,
            }}
          >
            <img
              src="/plates/tower.jpg"
              draggable={false}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "saturate(.72)",
              }}
            />
          </div>
          <div className="rm-row" style={{ marginTop: "3cqw" }}>
            <b
              style={{
                fontSize: n ? "7cqw" : "5cqw",
                transition: "font-size " + ease,
              }}
            >
              {t("午后斜阳", "Late light")}
            </b>
            {n ? "←" : "↗"}
          </div>
          <div
            style={{
              height: n ? "25cqw" : 0,
              overflow: "hidden",
              transition: "height " + ease,
            }}
          >
            <div className="rm-body" style={{ paddingTop: "2cqw" }}>
              {t(
                "夕阳落在窗框上，把房间切成一深一浅的两部分。",
                "The window divides the room into two planes of evening light.",
              )}
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
