"use client";
import { PrintPlate } from "../PrintPlate";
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
  function printArt(i: number) {
    return <PrintPlate index={i + 4} mono={alt} />;
  }

  const ease = "var(--dur) var(--flow)";
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const [warn, W] = useState(false),
    sizes = [1.3, 2.5, 1.7],
    picked = arr(3).filter((i) => n & (1 << i));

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
        data-study="print-picker"
        data-folio="board stock"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{picked.length} / 2</b>
            <span aria-live="polite">
              {warn
                ? t("最多选择两张", "Two prints maximum")
                : picked.reduce((a, i) => a + sizes[i], 0).toFixed(1) + " MB"}
            </span>
          </div>
          <div className="rm-row">
            {sizes.map((v, i) => {
              const on = picked.includes(i);
              return (
                <button
                  key={i}
                  aria-pressed={on}
                  onClick={() => {
                    if (!on && picked.length === 2) return W(true);
                    W(false);
                    N(n ^ (1 << i));
                  }}
                  style={{
                    position: "relative",
                    width: "25cqw",
                    transform: on ? "translateY(-2cqw)" : "none",
                    transition: "transform " + ease,
                    background: "var(--rm-panel)",
                    color: ink,
                    padding: "1.4cqw",
                    boxShadow: "0 1cqw 2cqw #0001",
                  }}
                >
                  <div style={{ height: "28cqw" }}>{printArt(i)}</div>
                  <div style={{ padding: "1cqw" }}>{v} MB</div>
                  {on && (
                    <span
                      className="rm-reveal"
                      style={{
                        position: "absolute",
                        top: "2cqw",
                        right: "2cqw",
                        width: "6cqw",
                        height: "6cqw",
                        background: "var(--rm-panel)",
                        color: ink,
                        textAlign: "center",
                        borderRadius: "50%",
                      }}
                    >
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
