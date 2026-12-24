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
  const claims = cn
    ? ["观众更喜欢看图。", "两人回到入口。"]
    : ["Visitors prefer pictures.", "Two went back."];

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
        data-study="inline-evidence"
        data-folio="leaf"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("展厅观察", "Gallery study")}</b>
            <span>04</span>
          </div>
          <div className="rm-body">
            {claims.map((s, i) => (
              <button
                key={s}
                aria-expanded={n === i + 1}
                onClick={() => N(n === i + 1 ? 0 : i + 1)}
                style={{
                  background: n === i + 1 ? "var(--soft)" : "transparent",
                  transition: "background " + ease,
                }}
              >
                {s}
                <sup className="rm-on">[{i + 1}]</sup>
              </button>
            ))}
          </div>
          <div style={{ height: "22cqw", marginTop: "4cqw" }}>
            {n > 0 && (
              <div
                key={n}
                className="rm-reveal"
                style={{ padding: "3cqw", background: "var(--soft)" }}
              >
                {n === 1
                  ? t(
                      "原文　三位观众先看图，再读说明。",
                      "Source　Three visitors looked at images first.",
                    )
                  : t(
                      "原文　两人返回入口查看地图。",
                      "Source　Two returned to see the map.",
                    )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
