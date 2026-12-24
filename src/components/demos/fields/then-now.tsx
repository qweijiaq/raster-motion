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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 260) / speedScale;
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
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const old = t("更快地抵达。", "arriving sooner."),
    now = t("沿途停留。", "stopping along the way.");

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
        data-study="then-now"
        data-folio="leaf type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "80%" }}>
          <div className="rm-row">
            {["03 / 14", "09 / 21"].map((s, i) => (
              <button
                aria-pressed={i === n}
                key={i}
                className={i === n ? "rm-on" : ""}
                onClick={() => N(i)}
              >
                {s}
              </button>
            ))}
          </div>
          <div style={{ height: "37cqw", paddingTop: "5cqw" }}>
            <div className="rm-h">
              {t("旅行的意义在于", "A journey is about")}
              <br />
              <span
                key={n}
                className="rm-reveal"
                style={{ display: "inline-block", color: accent }}
              >
                {n ? now : old}
              </span>
            </div>
            {n === 1 && (
              <div className="rm-reveal" style={{ marginTop: "3cqw" }}>
                {t("三月的判断　", "In March　")}
                <s>{old}</s>
              </div>
            )}
          </div>
          <div className="rm-k">
            {t("旅行日记　/　两次判断", "Journal　/　Two entries")}
          </div>
        </div>
      </div>
    </div>
  );
}
