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
    return <PrintPlate index={i + 0} mono={alt} />;
  }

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
        data-study="reading-desk"
        data-folio="leaf stock"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            {(cn ? ["阅读", "研究"] : ["Reading", "Research"]).map((s, i) => (
              <button
                key={s}
                className={i === n ? "rf-action" : ""}
                style={{ fontSize: "4.5cqw" }}
                onClick={() => N(i)}
                aria-pressed={n === i}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="rm-row">
            <div
              style={{
                width: "30cqw",
                height: "39cqw",
                boxShadow: "0 2cqw 4cqw #0003",
                transform: n ? "scale(.86) rotate(-6deg)" : "none",
                transition: "transform " + ease,
              }}
            >
              {printArt(3)}
            </div>
            <div style={{ width: "52%" }}>
              <div className="rm-h">{t("林线之上", "Treeline")}</div>
              <div className="rm-reveal" key={n} style={{ marginTop: "3cqw" }}>
                {n
                  ? t("树木为何在此止步？", "Why do trees stop here?")
                  : t(
                      "沿着山路往上走，最后一棵树消失在身后。",
                      "The last tree fell behind us.",
                    )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
