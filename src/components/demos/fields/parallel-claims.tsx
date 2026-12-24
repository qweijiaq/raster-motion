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
        data-study="parallel-claims"
        data-folio="night wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            {(cn ? ["主题", "分歧"] : ["Topic", "Dispute"]).map((s, i) => (
              <button
                key={i}
                className={n === i ? "rf-action" : ""}
                onClick={() => N(i)}
                aria-pressed={n === i}
              >
                {s}
              </button>
            ))}
          </div>
          <div style={{ height: "36cqw" }}>
            {!n ? (
              <div className="rf-title rm-reveal">
                {t("通勤与效率", "Commuting")}
                <br />
                <span style={{ fontSize: "4cqw", color: accent }}>
                  {t("两项研究", "Two studies")}
                </span>
              </div>
            ) : (
              <div className="rm-reveal">
                {(cn
                  ? ["通勤提供过渡时间", "通勤挤占休息时间"]
                  : ["A useful transition", "Less time to rest"]
                ).map((s, i) => (
                  <div key={s} className="rm-row" style={{ height: "16cqw" }}>
                    <b style={{ fontSize: "4cqw" }}>{s}</b>
                    <span>
                      {t("样例", "Study")} {i ? "B" : "A"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
