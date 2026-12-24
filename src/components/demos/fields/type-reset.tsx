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
        data-study="type-reset"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "85%" }}>
          <div className="rf-bar">
            <button className="rf-action" onClick={() => N(1)}>
              Aa ＋
            </button>
            <button disabled={!n} onClick={() => N(0)}>
              {t("恢复默认", "Reset")} ↺
            </button>
          </div>
          <div
            style={{ height: "36cqw", display: "grid", placeItems: "center" }}
          >
            <div
              className="rm-body"
              style={{
                textAlign: "center",
                width: n ? "98%" : "72%",
                fontSize: n ? "6cqw" : "4.4cqw",
                lineHeight: n ? 1.8 : 1.5,
                transition:
                  "width " +
                  ease +
                  ", font-size " +
                  ease +
                  ", line-height " +
                  ease,
              }}
            >
              {t(
                "松树的影子沿着窗台慢慢移动。",
                "Pine shadows drift along the sill.",
              )}
            </div>
          </div>
          <div className="rm-k" style={{ textAlign: "center" }}>
            {n ? "24 pt　/　1.8" : "18 pt　/　1.5"}
          </div>
        </div>
      </div>
    </div>
  );
}
