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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 220) / speedScale;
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
    "--flow": "cubic-bezier(.18,.66,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const pad = (i: number) => String(i).padStart(2, "0");
  useEffect(() => {
    if (n > 0) {
      const id = setTimeout(() => N(n - 1), 1000);
      return () => clearTimeout(id);
    }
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
        data-study="countdown-lock"
        data-folio="night dials"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ textAlign: "center" }}>
          <div style={{ position: "relative", height: "39cqw" }}>
            <svg viewBox="0 0 100 100" height="100%">
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="var(--soft)"
                strokeWidth="4"
              />
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke={accent}
                strokeWidth="4"
                transform="rotate(-90 50 50)"
                pathLength="4"
                strokeDasharray="4"
                strokeDashoffset={4 - n}
                style={{ transition: "stroke-dashoffset " + ease }}
              />
            </svg>
            <strong
              style={{
                position: "absolute",
                inset: 0,
                display: "grid",
                placeContent: "center",
                fontSize: "14cqw",
              }}
            >
              {pad(n)}
            </strong>
          </div>
          <button
            style={{
              marginTop: "5cqw",
              background: n ? "var(--soft)" : accent,
              color: n ? ink : bg,
              padding: "2cqw 5cqw",
              borderRadius: "1cqw",
              minWidth: "38cqw",
              textAlign: "center",
            }}
            disabled={n > 0}
            onClick={() => N(4)}
          >
            {n ? t("稍后再试", "Wait") : t("模拟重发", "Simulate resend")}
          </button>
        </div>
      </div>
    </div>
  );
}
