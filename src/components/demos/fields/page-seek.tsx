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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 240) / speedScale;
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
  function printArt(i: number) {
    return <PrintPlate index={i + 2} mono={alt} />;
  }
  const pad = (i: number) => String(i).padStart(2, "0");
  const [s, S] = useState("99"),
    [warn, W] = useState(false);
  function seek() {
    const v = Number(s);
    if (!Number.isInteger(v) || v < 1 || v > 12) {
      W(true);
      return;
    }
    W(false);
    N(v - 1);
  }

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
        data-study="page-seek"
        data-folio="stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rm-row rf-page">
          <div
            key={n}
            className="rm-reveal"
            style={{
              background: "var(--rm-panel)",
              padding: "3cqw",
              width: "36cqw",
              height: "47cqw",
            }}
          >
            <div style={{ height: "33cqw" }}>{printArt(n)}</div>
            <div style={{ textAlign: "center", marginTop: "2cqw" }}>
              {pad(n + 1)} / 12
            </div>
          </div>
          <div style={{ width: "48%" }}>
            <div className="rm-row">
              <input
                type="text"
                inputMode="numeric"
                aria-label={t("页码", "Page")}
                style={{
                  background: "var(--rm-panel)",
                  padding: "2cqw",
                  width: "16cqw",
                  fontSize: "4cqw",
                }}
                value={s}
                onChange={(e) => S(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) seek();
                }}
              />
              <button onClick={seek} className="rf-action">
                {t("跳转", "Go")} →
              </button>
            </div>
            <div role="status" style={{ height: "12cqw", marginTop: "2cqw" }}>
              {warn ? t("可用页码为 1–12", "Use pages 1–12") : ""}
            </div>
            <div className="rm-row">
              {[4, 8].map((v) => (
                <button
                  key={v}
                  onClick={() => {
                    S(String(v));
                    N(v - 1);
                    W(false);
                  }}
                >
                  P. {pad(v)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
