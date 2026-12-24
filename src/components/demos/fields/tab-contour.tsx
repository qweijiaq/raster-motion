"use client";
import { PrintPlate } from "../PrintPlate";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  function printArt(i: number) {
    return <PrintPlate index={i + 6} mono={alt} />;
  }

  const ease = "var(--dur) var(--flow)";
  const pad = (i: number) => String(i).padStart(2, "0");
  const labels = cn
    ? ["文章", "专题合集", "问答"]
    : ["Posts", "Collections", "Q & A"];
  const [bar, B] = useState([0, 0]);
  useLayoutEffect(() => {
    const node = box.current!,
      sync = () => {
        const x = node.querySelectorAll("button")[n];
        B([x.offsetLeft, x.offsetWidth]);
      };
    sync();
    const r = new ResizeObserver(sync);
    r.observe(node);
    return () => r.disconnect();
  }, [n]);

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
        data-study="tab-contour"
        data-folio="stock"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div
            className="rm-row"
            style={{
              position: "relative",
              paddingBottom: "3cqw",
              fontSize: "4cqw",
            }}
          >
            {labels.map((s, i) => (
              <button key={i} onClick={() => N(i)} aria-pressed={n === i}>
                {s}
              </button>
            ))}
            <div
              style={{
                position: "absolute",
                left: bar[0],
                width: bar[1],
                height: ".65cqw",
                bottom: 0,
                background: accent,
                transition:
                  "left " + ease + ",width " + ms * 0.78 + "ms ease-out",
              }}
            />
          </div>
          <div
            key={n}
            className="rm-reveal rm-row"
            style={{ marginTop: "6cqw" }}
          >
            <div style={{ width: "27cqw", height: "33cqw" }}>{printArt(n)}</div>
            <div style={{ width: "56%" }}>
              <span className="rm-k">{pad(n + 1)} / 03</span>
              <div className="rm-h">
                {
                  (cn
                    ? ["圆与回声", "潮汐手册", "光从哪来？"]
                    : ["Echoes", "Tide atlas", "Light?"])[n]
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
