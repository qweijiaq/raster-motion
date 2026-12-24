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
  const [q, Q] = useState(t("桥", "Bridge"));
  const titles = cn
    ? ["桥的历史", "桥上摘录", "桥梁设计"]
    : ["Bridge history", "Bridge notes", "Bridge design"];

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
        data-study="cross-library"
        data-folio="board  exhibit"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-print" aria-hidden>
            <PrintPlate index={7} mono={alt} />
          </div>
          <input
            aria-label={t("查询", "Query")}
            value={q}
            onChange={(e) => Q(e.target.value)}
            style={{
              padding: "3cqw",
              background: "var(--rm-panel)",
              width: "100%",
            }}
          />
          <div className="rm-row" style={{ height: "15cqw" }}>
            {(cn ? ["书架", "笔记", "文稿"] : ["Books", "Notes", "Drafts"]).map(
              (s, i) => (
                <button
                  aria-pressed={n === i}
                  className={n === i ? "rf-action" : ""}
                  key={s}
                  onClick={() => N(i)}
                >
                  {s}
                </button>
              ),
            )}
          </div>
          <div key={n} className="rm-reveal" style={{ height: "20cqw" }}>
            {titles[n].toLowerCase().includes(q.toLowerCase()) ? (
              <>
                <b>{titles[n]}</b>
                <br />
                {t("来自《建造》", "From Building")} · § 0{n + 1}
              </>
            ) : (
              t("没有匹配", "No results")
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
