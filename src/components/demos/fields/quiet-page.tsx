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
        data-study="quiet-page"
        data-folio="desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "100%", textAlign: "center" }}>
          {[0, 1].map((i) => (
            <div
              aria-hidden
              key={i}
              style={{
                position: "absolute",
                left: i ? "auto" : "4%",
                right: i ? "4%" : "auto",
                top: "30%",
                width: "10%",
                opacity: n ? 0 : 1,
                transform: n
                  ? "translateX(" + (i ? "" : "-") + "120%)"
                  : "none",
                transition:
                  "transform var(--dur) ease-out, opacity var(--dur) ease-out",
                fontSize: "3cqw",
                lineHeight: 3,
              }}
            >
              {i ? (
                <>
                  Aa
                  <br />
                  86%
                  <br />¶
                </>
              ) : (
                <>
                  01
                  <br />
                  <b>02</b>
                  <br />
                  03
                </>
              )}
            </div>
          ))}
          <svg viewBox="0 0 120 45" width="52%" style={{ margin: "auto" }}>
            <circle cx="77" cy="14" r="10" fill={alt ? ink : "#ce5d2c"} />
            <path d="M0 43L37 6 55 24 75 13 120 43" fill={ink} opacity=".4" />
            <path d="M7 43L46 18 66 34 98 22 120 43" fill={ink} />
          </svg>
          <div
            className="rm-body"
            style={{ marginBlock: "4cqw", fontSize: "4.2cqw" }}
          >
            {t("太阳还没翻过山脊，", "Before the sun rose,")}
            <br />
            {t("林子里已经有了风。", "the trees were stirring.")}
          </div>
          <button className="rm-on" aria-pressed={!!n} onClick={() => N(1 - n)}>
            {n ? t("恢复工具", "Show tools") : t("进入专注", "Focus mode")}
          </button>
        </div>
      </div>
    </div>
  );
}
