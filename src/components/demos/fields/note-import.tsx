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
  const samples = cn
      ? ["白露", "秋分", "白露", ""]
      : ["Dew", "Equinox", "Dew", ""],
    unique = [...new Set(samples.filter(Boolean))];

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
        data-study="note-import"
        data-folio="board wax files exhibit"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-print" aria-hidden>
            <PrintPlate index={3} mono={alt} />
          </div>
          <div className="rf-bar">
            <b>{t("笔记样例", "Notes")}</b>
            <button className="rf-action" onClick={() => N(1 - n)}>
              {n ? t("重置", "Reset") : t("模拟导入", "Simulate import")}
            </button>
          </div>
          <div style={{ height: "36cqw" }}>
            {n ? (
              <div className="rm-reveal">
                <div className="rm-h">
                  {unique.length} {t("新增", "new")}
                </div>
                <div style={{ marginBlock: "3cqw" }}>
                  {t("重复 1　空白 1", "1 duplicate　1 blank")}
                </div>
                {unique.map((s) => (
                  <span key={s} className="rm-lit">
                    {s}　
                  </span>
                ))}
              </div>
            ) : (
              samples.map((s, i) => (
                <div key={i} style={{ lineHeight: 2 }}>
                  0{i + 1}　{s || "—"}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
