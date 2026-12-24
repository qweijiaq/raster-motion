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
  const focus = (i = 0) =>
    requestAnimationFrame(() => {
      if (!box.current?.closest("[inert]"))
        box.current
          ?.querySelectorAll("button")
          [i]?.focus({ preventScroll: true });
    });
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--land": "url(/plates/museum.jpg)",
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const path = cn ? ["图书馆", "设计", "排版"] : ["Library", "Design", "Type"];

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
        data-study="path-drill"
        data-folio="sky photohead wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            {path.slice(0, n + 1).map((s, i) => (
              <button
                className="rf-action"
                key={i}
                disabled={i === n}
                onClick={() => {
                  N(i);
                  focus(i + 1);
                }}
              >
                {i ? " / " : ""}
                {s}
              </button>
            ))}
          </div>
          <div key={n} className="rm-reveal">
            {n !== 2 ? (
              <button
                className="rm-row"
                style={{ width: "100%" }}
                onClick={() => {
                  N(n + 1);
                  focus(n === 1 ? 1 : n + 2);
                }}
              >
                <span className="rf-title">{path[n + 1]}</span>
                <span style={{ fontSize: "9cqw" }}>→</span>
              </button>
            ) : (
              <div className="rm-body">
                {t(
                  "字体　字号　行距　版心",
                  "Type, scale, leading and measure",
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
