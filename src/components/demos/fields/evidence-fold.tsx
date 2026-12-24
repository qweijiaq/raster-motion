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
    "--land": "url(/plates/ridge.jpg)",
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const pad = (i: number) => String(i).padStart(2, "0");
  const labels = cn ? ["站点日志", "行车时刻表"] : ["Station log", "Timetable"];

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
        data-study="evidence-fold"
        data-folio="sky photohead type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <button
            className="rm-row"
            style={{ fontSize: "4.7cqw", width: "100%", fontWeight: 600 }}
            aria-expanded={n > 0}
            onClick={() => N(n ? 0 : 1)}
          >
            {t("首班车早于日出", "First train before dawn")}
            <span>{n ? "−" : "＋"}</span>
          </button>
          <div
            inert={!n}
            style={{
              height: n ? "38cqw" : 0,
              overflow: "hidden",
              transition: "height " + ease,
            }}
          >
            {labels.map((s, i) => (
              <div key={s}>
                <button
                  aria-expanded={n === i + 2}
                  className="rf-action"
                  style={{ paddingInline: "1cqw", marginTop: "3cqw" }}
                  onClick={() => N(n === i + 2 ? 1 : i + 2)}
                >
                  {pad(i + 1)}　{s}
                </button>
                {n === i + 2 && (
                  <div className="rm-reveal">
                    {i
                      ? t("05:45 发往山口。", "05:45 to the pass.")
                      : t("当日日出时间为 06:12。", "Sunrise at 06:12.")}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
