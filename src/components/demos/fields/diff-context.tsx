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
        data-study="diff-context"
        data-folio="night"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          className="rf-page"
          style={{ fontFamily: "monospace", fontSize: "3.5cqw" }}
        >
          <div style={{ color: accent }}>− const gap = 12</div>
          <div>+ const gap = 16</div>
          <button
            aria-expanded={!!n}
            onClick={() => N(1 - n)}
            style={{
              display: "block",
              width: "100%",
              background: "var(--soft)",
              padding: "2cqw",
              marginBlock: "2cqw",
            }}
          >
            {n
              ? t("− 收起", "− Collapse")
              : t("＋ 展开 3 行", "＋ Show 3 lines")}
          </button>
          <div
            aria-hidden={!n}
            style={{
              height: n ? "18cqw" : 0,
              overflow: "hidden",
              transition: "height " + ease,
              opacity: 0.78,
            }}
          >
            　 const cols = 3<br />　 const rows = 5<br />　 const base = 8
          </div>
          <div style={{ color: accent }}>− const width = 640</div>
          <div>+ const width = 720</div>
        </div>
      </div>
    </div>
  );
}
